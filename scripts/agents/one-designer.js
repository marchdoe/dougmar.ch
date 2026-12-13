/**
 * The one designer (Plan 14, spec 14 item 9): one agent that decides tonight's
 * page and builds it as `mockup.html`, renders it, looks at it and revises it,
 * then describes what it built in the Art Director's blocks. It replaces the
 * Art Director and the mockup designer and critic loop when `ONE_DESIGNER=1` (the nightly from 2026-12-12).
 *
 * The call runs in a private temp folder. The folder holds the recent nights'
 * and the floor nights' captures as images, the render shim
 * (`prepareRenderTool` in render-mockup.js), and the `mockup.html` the agent
 * writes. The reply carries the blocks; the page is read from the folder and
 * added to the reply as a `===FILE:mockup.html===` block before the reply is
 * taped, so a resume from the tape has the page without the folder.
 *
 * The reply is checked by the Art Director's validators, minus SELF_CHECK.
 *
 * @module
 */
import { copyFile, mkdir, mkdtemp, readFile, realpath, rm, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { callTapedCLI } from '../utils/call-tape.js'
import { parseDelimiterResponse } from '../utils/delimiter-parser.js'
import { modelFor } from '../utils/models.js'
import { budgetFor } from '../utils/budgets.js'
import { newBoundaryId, serialiseSignals, wrapAsData } from '../utils/data-boundary.js'
import { readRecentBuilds } from '../utils/recent-builds.js'
import { pickBuild } from '../utils/archive-record.js'
import { loadTier } from '../utils/reference-tiers.js'
import { prepareRenderTool } from '../render-mockup.js'
import { AI_VOCABULARY, CONNECTIVE_TELLS, SELF_REFERENCE } from '../utils/copy-tells.js'
import { NARROW_VIEWPORT } from '../../elements/chassis/viewports.js'
import { validateArtDirectorResult } from './art-director.js'
import { blockRequest, spliceBlockAnswer } from '../utils/ad-block-splice.js'
import { calloutProblems, parseCalloutBlock } from '../utils/page-callout.js'
import { isOwnerName, ownerName, parseFormBlock } from '../utils/page-form.js'

/** The minutes the prompt asks the designer to spend. The call's cap is in budgets.js. */
export const ONE_DESIGNER_WORK_MIN = 25

/** How many recent nights the folder holds, newest first. The digest's window. */
export const RECENT_NIGHT_IMAGES = 14

/**
 * What Doug said about a floor night beyond its reference description. 10-17
 * is kept for its type and colour; its faint halftone fails the no-texture
 * rule (Spec 14 items 8 and 13).
 */
const FLOOR_NOTES = {
  '2026-10-17': 'Its faint halftone is not the part to copy; the type and colour are.',
}

/** The file the designer writes, inside its folder. */
const MOCKUP_FILE = 'mockup.html'

/**
 * Copy one file if it exists. Returns the target's name inside its folder, or
 * null when the source is missing.
 * @param {string} from
 * @param {string} to
 */
async function copyIfPresent(from, to) {
  if (!existsSync(from)) return null
  await copyFile(from, to)
  return path.basename(to)
}

/**
 * The 1440 fold and the phone strip of one archived build, copied into `dir`
 * as `<date>-1440.png` and `<date>-phone.jpg`.
 * @param {string} buildDir
 * @param {string} dir
 * @param {string} date
 * @returns {Promise<string[]>} the names copied
 */
async function copyNightImages(buildDir, dir, date) {
  const copied = [
    await copyIfPresent(path.join(buildDir, 'screenshot.png'), path.join(dir, `${date}-1440.png`)),
    await copyIfPresent(
      path.join(buildDir, 'screenshot-mobile.jpg'),
      path.join(dir, `${date}-phone.jpg`)
    ),
  ]
  return copied.filter(Boolean)
}

/**
 * The floor nights (references/index.yml, `tier: floor`): the 1440 reference
 * image, and the phone strip from the archive when that night has one.
 * @param {string} root
 * @param {string} dir
 * @returns {Promise<Array<{ date: string|null, description: string, files: string[] }>>}
 */
async function copyFloorImages(root, dir) {
  const { entries } = await loadTier({ root, tier: 'floor' })
  const floor = []
  for (const entry of entries) {
    const stem = entry.date ?? path.parse(entry.file).name
    const files = [
      await copyIfPresent(entry.path, path.join(dir, `${stem}-1440${path.extname(entry.file)}`)),
    ]
    if (entry.date) {
      const { buildDir } = pickBuild(path.join(root, 'archive', entry.date))
      if (buildDir) {
        files.push(
          await copyIfPresent(
            path.join(buildDir, 'screenshot-mobile.jpg'),
            path.join(dir, `${stem}-phone.jpg`)
          )
        )
      }
    }
    floor.push({ date: entry.date, description: entry.description, files: files.filter(Boolean) })
  }
  return floor
}

/**
 * The designer's private folder: `recent/` and `floor/` images, and the render
 * shim. Resolved through realpath, as vision-router.js does, because macOS
 * hands out a /var path that is a symlink and the CLI's read check compares
 * real paths.
 *
 * @param {{ root: string, today: string }} opts
 * @returns {Promise<{ dir: string, recent: Array<{ date: string, files: string[] }>, floor: Array<{ date: string|null, description: string, files: string[] }>, renderTool: Awaited<ReturnType<typeof prepareRenderTool>>, cleanup: () => Promise<void> }>}
 */
export async function prepareDesignerFolder({ root, today }) {
  const dir = await realpath(await mkdtemp(path.join(os.tmpdir(), 'one-designer-')))
  const cleanup = () => rm(dir, { recursive: true, force: true })
  try {
    await mkdir(path.join(dir, 'recent'))
    await mkdir(path.join(dir, 'floor'))
    const recent = []
    const builds = readRecentBuilds(path.join(root, 'archive'), {
      lookbackDays: RECENT_NIGHT_IMAGES,
      before: today,
    })
    for (const { date, buildDir } of builds) {
      const files = await copyNightImages(buildDir, path.join(dir, 'recent'), date)
      if (files.length > 0) recent.push({ date, files })
    }
    const floor = await copyFloorImages(root, path.join(dir, 'floor'))
    const renderTool = await prepareRenderTool(dir)
    return { dir, recent, floor, renderTool, cleanup }
  } catch (err) {
    await cleanup()
    throw err
  }
}

/**
 * The system prompt: one-designer.md with its placeholders filled. The
 * viewport, type-floor and data-boundary tokens are filled by loadPrompt.
 * @param {string} raw one-designer.md as loadPrompt returns it
 * @param {{ workdir: string, renderCommand: string, chassisSelectionFacts: string, semanticColorContract: string }} fill
 * @returns {string}
 */
export function assembleOneDesignerSystemPrompt(raw, fill) {
  const replacements = {
    '{{WORKDIR}}': fill.workdir,
    '{{RENDER_COMMAND}}': fill.renderCommand,
    '{{TIME_BUDGET_MIN}}': String(ONE_DESIGNER_WORK_MIN),
    '{{CHASSIS_SELECTION_FACTS}}': fill.chassisSelectionFacts,
    '{{SEMANTIC_COLOR_CONTRACT}}': fill.semanticColorContract,
  }
  let text = raw
  for (const [token, value] of Object.entries(replacements)) {
    if (!text.includes(token))
      throw new Error(`one-designer.md is missing its ${token} placeholder`)
    text = text.replaceAll(token, value)
  }
  return text
}

/** The words and phrases the copy check rejects, as a prompt section. */
export function formatCopyCheck() {
  const patterns = [...CONNECTIVE_TELLS, ...SELF_REFERENCE].map((re) => `\`${re.source}\``)
  return [
    '## What the copy check rejects',
    '',
    'Code reads every visible line of the built site and fails the night on any of these.',
    '',
    `- The em dash (—). An en dash (–) inside a score or a range is fine.`,
    `- These words, whole-word, any case: ${AI_VOCABULARY.join(', ')}.`,
    `- These patterns: ${patterns.join(', ')}.`,
  ].join('\n')
}

/**
 * The images in the folder, for the prompt: where each night is, and what
 * Doug said about each floor night.
 * @param {{ recent: Array<{ date: string, files: string[] }>, floor: Array<{ date: string|null, description: string, files: string[] }> }} folder
 * @returns {string}
 */
export function formatFolderImages({ recent, floor }) {
  const lines = ['## Images in your folder', '']
  lines.push(
    `Each phone image is the whole page at ${NARROW_VIEWPORT.width}, cut into folds and laid in a row; the first fold is on the left.`,
    ''
  )
  lines.push("### floor/ (Doug's best nights)", '')
  if (floor.length === 0) lines.push('(none this run)')
  for (const night of floor) {
    const note = FLOOR_NOTES[night.date] ? ` ${FLOOR_NOTES[night.date]}` : ''
    lines.push(`- ${night.files.map((f) => `floor/${f}`).join(', ')}: ${night.description}${note}`)
  }
  lines.push('', '### recent/ (the last nights, newest first)', '')
  if (recent.length === 0) lines.push('(none this run)')
  for (const night of recent) {
    lines.push(`- ${night.date}: ${night.files.map((f) => `recent/${f}`).join(', ')}`)
  }
  return lines.join('\n')
}

/**
 * The user prompt. Pure, so a test can drive it.
 *
 * The signals are text a stranger or an earlier
 * model run wrote, so each goes inside a boundary tag (data-boundary.js).
 *
 * @param {{
 *   boundaryId?: string,
 *   signals: object,
 *   contentSummary: string,
 *   workRecords?: string,
 *   chassisCatalogBlock: string,
 *   brandContract: string,
 *   brandSvg: string,
 *   brandMonoSvg: string,
 *   clientMarksBlock?: string,
 *   tasteMemoryBlock?: string,
 *   voiceBlock?: string,
 *   recentRatings?: string,
 *   unslopRef?: string,
 *   copyDeck?: string,
 *   recentForms?: string,
 *   folderImages: string,
 *   retryContext?: string,
 * }} ctx
 * @returns {string}
 */
export function buildOneDesignerUserPrompt({
  boundaryId = newBoundaryId(),
  signals,
  contentSummary,
  workRecords,
  chassisCatalogBlock,
  brandContract,
  brandSvg,
  brandMonoSvg,
  clientMarksBlock,
  tasteMemoryBlock,
  voiceBlock,
  recentRatings,
  unslopRef,
  copyDeck,
  recentForms,
  folderImages,
  retryContext,
}) {
  const sections = [
    tasteMemoryBlock,
    voiceBlock,
    recentRatings && `## Doug's recent ratings\n\n${recentRatings}`,
    copyDeck,
    recentForms,
    folderImages,
    `## Today's signals\n\n${wrapAsData('signals', `\`\`\`yaml\n${serialiseSignals(signals)}\n\`\`\``, boundaryId)}`,
    `## Site content\n\n${contentSummary}`,
    workRecords &&
      `## Work records (what the site may say about Doug's work and life)\n\n${workRecords}`,
    `## Typography chassis catalogue\n\n${chassisCatalogBlock}`,
    brandContract,
    `## Brand mark SVG (original colours)\n\n\`\`\`html\n${brandSvg}\n\`\`\`\n\n## Brand mark SVG (single colour, currentColor)\n\n\`\`\`html\n${brandMonoSvg}\n\`\`\``,
    clientMarksBlock,
    formatCopyCheck(),
    unslopRef && `## Writing reference (unslop)\n\n${unslopRef}`,
    retryContext,
  ]
  return sections.filter(Boolean).join('\n\n---\n\n')
}

/**
 * The live reply with the folder's `mockup.html` added as a FILE block, or
 * the reply alone when the designer wrote no file (the validator says so).
 * @param {string} workdir
 * @param {string} reply
 * @returns {Promise<string>}
 */
export async function withFolderMockup(workdir, reply) {
  let html
  try {
    html = await readFile(path.join(workdir, MOCKUP_FILE), 'utf8')
  } catch {
    return reply
  }
  return `${reply.trimEnd()}\n\n===FILE:${MOCKUP_FILE}===\n${html.trim()}\n`
}

/**
 * A validation error that names what failed, with the reply on it.
 * @param {string} message
 * @param {string} reply
 * @param {string} [block] the one block the rejection names, for a block retry
 */
function rejection(message, reply, block) {
  const err = new Error(message)
  err.reply = reply
  if (block) err.block = block
  return err
}

/**
 * The mockup's own checks: present, and free of script. The last
 * `mockup.html` block wins, which is the folder's copy when the designer
 * also pasted one into its reply.
 * @param {ReturnType<typeof parseDelimiterResponse>} parsed
 * @returns {string} the page
 */
export function mockupFromReply(parsed) {
  const html = (parsed.files || []).filter((f) => f.path === MOCKUP_FILE).at(-1)?.content
  if (!html) throw new Error(`no ${MOCKUP_FILE} in the designer's folder`)
  if (/<script\b/i.test(html)) {
    throw new Error(`${MOCKUP_FILE} contains a <script> tag; the mockup must be JS-free`)
  }
  return html
}

/**
 * The archive's human-readable brief, in the headings `signals-brief.md`
 * readers know (archive-record.js BRIEF_SECTIONS). No Self-Check: the
 * designer looked at its own render instead.
 * @param {ReturnType<typeof parseDelimiterResponse>} parsed
 */
function composeBrief(parsed) {
  return [
    '## Hero Copy',
    parsed.hero_copy,
    '',
    '## Hero Rationale',
    parsed.hero_rationale || '(none)',
    '',
    '## Composition',
    parsed.composition || '',
    '',
    '## Composition Rationale',
    parsed.composition_rationale || '',
    '',
    '## Mobile',
    parsed.mobile || '',
    '',
    '## Chassis',
    parsed.chassis_id,
    '',
    '## Visual Specification',
    parsed.visual_spec,
    '',
    '## Rationale',
    parsed.rationale || '',
  ].join('\n')
}

/**
 * The result the phase uses, in the Art Director's shape (runArtDirector),
 * plus the page, its interior notes and the designer's problems.
 * @param {ReturnType<typeof parseDelimiterResponse>} parsed
 * @param {string} text the reply the result was parsed from
 * @param {string} mockupHtml
 */
function composeResult(parsed, text, mockupHtml) {
  return {
    heroCopy: parsed.hero_copy,
    heroRationale: parsed.hero_rationale || '',
    heroSource: '',
    archetype: '',
    chassisId: parsed.chassis_id,
    presetTs: parsed.files.find((f) => f.path === 'elements/preset.ts').content,
    visualSpec: parsed.visual_spec,
    selfCheck: '',
    measurables: parsed.measurables,
    shell: parsed.shell,
    header: parsed.header,
    typeTreatment: parsed.type_treatment,
    mobile: parsed.mobile,
    motion: parsed.motion,
    composition: parsed.composition,
    compositionRationale: parsed.composition_rationale,
    rationale: parsed.rationale || '',
    designBrief: parsed.design_brief || '',
    colorScheme: parsed.color_scheme || null,
    brief: composeBrief(parsed),
    reply: text,
    mockupHtml,
    interiorNotes: parsed.interior_notes,
    problems: parsed.problems || '',
    form: parseFormBlock(parsed.form),
    callout: parsed.callout_line ?? null,
  }
}

/**
 * The night's callout line, or null for Doug's fixed line. A first reply
 * with a bad line is sent back with the reason; a retry's bad line ships the
 * night with the fixed line rather than failing it over one sentence.
 * @param {string|undefined} block the ===CALLOUT=== block
 * @param {{ retryContext?: string }} ctx
 * @returns {string|null}
 */
function settleCallout(block, ctx) {
  const line = parseCalloutBlock(block)
  const problems = calloutProblems(line)
  if (!problems.length) return line
  if (!ctx.retryContext) {
    // Named, so the retry asks for this one block, not a whole new page.
    const err = new Error(problems.join('; '))
    err.block = 'CALLOUT'
    throw err
  }
  console.warn(`  [one-designer] callout falls back to the fixed line: ${problems.join('; ')}`)
  return null
}

/**
 * Parse and check a reply, and compose the result. The shape is the Art
 * Director's result (runArtDirector), so the Art Director phase's settle
 * steps take it as they are, plus the page, its interior notes and the
 * designer's problems.
 * @param {string} text the reply with the folder's mockup added
 * @param {{ retryContext?: string, failureDumpPath?: string }} ctx
 */
export async function settleOneDesignerReply(text, ctx = {}) {
  let parsed
  try {
    parsed = parseDelimiterResponse(text)
  } catch (err) {
    throw rejection(`one designer reply unparseable: ${err.message}`, text)
  }
  let mockupHtml
  try {
    // A retry tolerates spec findings, as the Art Director's does.
    for (const finding of validateArtDirectorResult(parsed, {
      enforceSpec: !ctx.retryContext,
      requireSelfCheck: false,
    })) {
      console.warn(`  [one-designer] shipping a spec finding after the retry: ${finding}`)
    }
    mockupHtml = mockupFromReply(parsed)
    if (!parsed.interior_notes) throw new Error('reply missing ===INTERIOR_NOTES===')
    if (!parseFormBlock(parsed.form)) throw new Error('reply missing ===FORM=== with a name: line')
    if (!isOwnerName(parsed.hero_copy)) {
      throw new Error(`HERO_COPY must be Doug's name, "${ownerName()}", not "${parsed.hero_copy}"`)
    }
    parsed.callout_line = settleCallout(parsed.callout, ctx)
  } catch (err) {
    console.error(`  [one-designer] rejected: ${err.message}`)
    if (ctx.failureDumpPath) await writeFile(ctx.failureDumpPath, text, 'utf8').catch(() => {})
    throw rejection(err.message, text, err.block)
  }

  return composeResult(parsed, text, mockupHtml)
}

/**
 * One call to the designer, in its folder with the render tool, and its reply
 * settled. A transport error arrives with `transport` set, from the CLI.
 *
 * @param {Parameters<typeof buildOneDesignerUserPrompt>[0] & {
 *   systemPrompt: string,
 *   workdir: string,
 *   renderTool: Awaited<ReturnType<typeof prepareRenderTool>>,
 *   purpose?: string,
 *   failureDumpPath?: string,
 * }} ctx
 * @returns {ReturnType<typeof settleOneDesignerReply>}
 */
export async function runOneDesigner(ctx) {
  return settleOneDesignerReply(await callOneDesigner(ctx), ctx)
}

/**
 * Ask for named blocks of a rejected reply again, and splice the answer in
 * (spec 11 1a, as the Art Director's block retry does). Used when a block
 * that describes the page failed its check: the page stands, only its
 * description changes. The spliced reply is checked whole, like a fresh one.
 * @param {Parameters<typeof runOneDesigner>[0]} ctx
 * @param {{ reply: string, blocks: string[], reason: string }} request
 * @returns {ReturnType<typeof settleOneDesignerReply>}
 */
export async function runOneDesignerBlockRetry(ctx, { reply, blocks, reason }) {
  const blockCtx = {
    ...ctx,
    purpose: 'block-retry',
    retryContext: blockRequest({ reply, blocks, reason }),
  }
  const answer = await callOneDesigner(blockCtx, { withFolder: false })
  const spliced = spliceBlockAnswer(reply, answer, blocks)
  if (!spliced.ok) throw new Error(`one designer block retry did not splice: ${spliced.error}`)
  return settleOneDesignerReply(spliced.reply, blockCtx)
}

/**
 * One call in the designer's folder with the render tool. A transport error
 * arrives with `transport` set, from the CLI. `withFolder: false` makes the
 * call with no tools: a block retry describes the page that stands, so it
 * must not be able to change it.
 * @param {Parameters<typeof runOneDesigner>[0]} ctx
 * @param {{ withFolder?: boolean }} [options]
 * @returns {Promise<string>} the reply with the folder's page added
 */
function callOneDesigner(ctx, { withFolder = true } = {}) {
  const { workdir, renderTool } = ctx
  const folder = withFolder
    ? {
        readableDir: workdir,
        tools: renderTool.tools,
        allowedTools: renderTool.allowedTools,
        disallowedTools: renderTool.disallowedTools,
        complete: (reply) => withFolderMockup(workdir, reply),
      }
    : {}
  return callTapedCLI('one-designer', ctx.systemPrompt, buildOneDesignerUserPrompt(ctx), {
    ...budgetFor('one-designer'),
    model: modelFor('one-designer'),
    purpose: ctx.purpose,
    ...folder,
  })
}
