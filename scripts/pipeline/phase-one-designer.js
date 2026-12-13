/**
 * The one designer's phase (Plan 14, spec 14 item 9), in place of the Art
 * Director phase and the mockup phase when `ONE_DESIGNER=1`.
 *
 * One agent decides the page, builds `mockup.html`, renders it and looks at it
 * (agents/one-designer.js). Its reply is in the Art Director's blocks, so this
 * phase settles it with the Art Director phase's own steps, minus the hero
 * repeat check (the h1 is Doug's name every night): the preset and the
 * orchestrator-owned files, `today.brief.md`, and
 * codegen with its one retry. Then the mockup precheck measures the finished
 * page, and a page with measured faults goes back to the designer with the
 * findings, at most twice. There is no mockup critic: the designer judged its
 * own render, and the screenshot critic still judges the built site.
 *
 * Leaves `state.ad` and `state.design` in the shapes the engineer, build,
 * gate and archive phases read, so nothing after this phase knows which arm
 * ran.
 *
 * @module
 */
import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { CHASSIS_CATALOG } from '../../elements/chassis/index.js'
import {
  assembleOneDesignerSystemPrompt,
  formatFolderImages,
  prepareDesignerFolder,
  runOneDesigner,
  runOneDesignerBlockRetry,
} from '../agents/one-designer.js'
import { writeFiles } from '../utils/file-manager.js'
import { noteRetry } from '../utils/cost-ledger.js'
import { loadPrompt } from '../utils/prompt-loader.js'
import { pastDeadline } from '../utils/run-budget.js'
import { formatChassisCatalogForPrompt, formatChassisSelectionForPrompt } from '../utils/chassis.js'
import { formatSemanticContractForArtDirector } from '../utils/semantic-contract.js'
import { formatClientMarksForPrompt, readClientMarkSources } from '../utils/client-marks.js'
import { formatPrecheckForDesigner, precheckMadeProgress } from '../utils/mockup-precheck.js'
import { formatTuple } from '../utils/composition-grammar.js'
import { formatRecentCallouts, readRecentCallouts } from '../utils/page-callout.js'
import { formatRecentForms, readCopyDeck, readRecentForms } from '../utils/page-form.js'
import {
  logDeclarations,
  parseDeclarations,
  resolveChassis,
  settleCodegen,
  validateCodegen,
  warnOnColorScheme,
  writeBriefArtifact,
  writeChassisFiles,
} from './phase-art-director.js'
import {
  buildEnrichedBrief,
  precheckMockup,
  readWorkRecords,
  recordPrecheck,
} from './phase-mockup.js'

/**
 * What `lane.json` records for a night the one designer made. It picked from
 * no lane, and the archive reads an id and a register. The lane picker and
 * the uniqueness index read this id back as a lane they do not know: the
 * picker ignores it, and the index scores consecutive one-designer nights as
 * the same lane, which the vote does not read.
 */
export const ONE_DESIGNER_LANE = Object.freeze({ id: 'one-designer', register: 'open', body: '' })

/** How many times measured faults send the page back to the designer. */
export const MAX_PRECHECK_REVISIONS = 2

/**
 * The instruction a re-ask carries when a step asks for some blocks again
 * (askForBlocks in phase-art-director.js). The designer has no block splice:
 * it changes the page and replies whole.
 * @param {{ blocks: string[], reason: string }} request
 */
function reaskContext({ reason }) {
  return `## Asked again\n\n${reason}\n\nChange what that needs in \`mockup.html\`, render it and look again, then reply with every block.`
}

/**
 * Everything the designer is asked with, once, as a function of what differs
 * between asks. `blockRetry` arrives from askForBlocks and is turned into a
 * whole re-ask.
 * @param {import('./run-state.js').RunState} state
 * @param {Awaited<ReturnType<typeof prepareDesignerFolder>>} folder
 * @returns {Promise<(extra: object) => ReturnType<typeof runOneDesigner>>}
 */
async function prepareOneDesigner(state, folder) {
  const { root, signals, contentSummary, boundaryId, today } = state
  const systemPrompt = assembleOneDesignerSystemPrompt(
    await loadPrompt('one-designer.md', { root }),
    {
      workdir: folder.dir,
      renderCommand: folder.renderTool.command,
      chassisSelectionFacts: formatChassisSelectionForPrompt(CHASSIS_CATALOG),
      semanticColorContract: formatSemanticContractForArtDirector(),
    }
  )
  const base = {
    boundaryId,
    signals,
    contentSummary,
    workRecords: await readWorkRecords(root),
    chassisCatalogBlock: formatChassisCatalogForPrompt(CHASSIS_CATALOG),
    brandContract: state.prompts.brandContract,
    brandSvg: await readFile(path.join(root, 'app/assets/logo.svg'), 'utf8'),
    brandMonoSvg: await readFile(path.join(root, 'app/assets/logo-mono.svg'), 'utf8'),
    clientMarksBlock: formatClientMarksForPrompt(readClientMarkSources({ root })),
    tasteMemoryBlock: state.inputs.tasteMemoryBlock,
    voiceBlock: state.inputs.voiceBlock,
    recentRatings: state.inputs.recentRatings,
    unslopRef: await loadPrompt('unslop.md', { root }),
    copyDeck: readCopyDeck(),
    recentForms: [
      formatRecentForms(readRecentForms(path.join(root, 'archive'), { before: today }), boundaryId),
      formatRecentCallouts(
        readRecentCallouts(path.join(root, 'archive'), { before: today }),
        boundaryId
      ),
    ].join('\n\n'),
    folderImages: formatFolderImages(folder),
    systemPrompt,
    workdir: folder.dir,
    renderTool: folder.renderTool,
    failureDumpPath: path.join(root, 'signals', 'one-designer-last-failed.txt'),
  }
  return ({ blockRetry, spliceBlocks, ...extra }) => {
    if (spliceBlocks) return runOneDesignerBlockRetry(base, spliceBlocks)
    return runOneDesigner({
      ...base,
      ...(blockRetry ? { purpose: 'block-retry', retryContext: reaskContext(blockRetry) } : extra),
    })
  }
}

/**
 * How many times a reply rejected over one describing block is asked for
 * that block alone before the whole reply is asked for again. The 12-10
 * proof run failed on two different blocks in two whole replies: each whole
 * re-ask fixed the block it was told about and got another one wrong.
 */
export const MAX_BLOCK_RETRIES = 3

/**
 * Ask for the rejected block alone until the reply settles, a rejection
 * names no single block, or the retries run out. Returns the settled reply,
 * or null, and the last rejection.
 * @param {(extra: object) => ReturnType<typeof runOneDesigner>} ask
 * @param {Error & { block?: string, reply?: string }} err
 * @returns {Promise<{ result: object|null, err: Error }>}
 */
async function retryBlocks(ask, err) {
  let last = err
  for (let i = 0; i < MAX_BLOCK_RETRIES && last.block && last.reply; i++) {
    console.warn(`  one designer rejected (${last.message}), asking for ===${last.block}=== alone`)
    noteRetry()
    try {
      const result = await ask({
        spliceBlocks: { reply: last.reply, blocks: [last.block], reason: last.message },
      })
      return { result, err: last }
    } catch (next) {
      if (next.transport) throw new Error(`one designer failed: ${next.message}`)
      // A rejected spliced reply carries the newest reason; a splice that
      // failed carries no reply, and the reason before it still stands.
      if (!next.reply) break
      last = next
    }
  }
  return { result: null, err: last }
}

/**
 * The first ask; on a rejection that names one block, that block alone
 * (retryBlocks); then one whole retry with the reason. A transport error is
 * thrown: a dead model answers a retry the same way.
 * @param {(extra: object) => ReturnType<typeof runOneDesigner>} ask
 */
async function askWithRetry(ask) {
  try {
    return await ask({ purpose: 'first' })
  } catch (rejected) {
    if (rejected.transport) throw new Error(`one designer failed: ${rejected.message}`)
    const { result, err: firstErr } = await retryBlocks(ask, rejected)
    if (result) return result
    console.warn(`  one designer rejected (${firstErr.message}), asking once more with the reason`)
    noteRetry()
    try {
      return await ask({
        purpose: 'retry',
        retryContext: `## Your previous reply was rejected\n\n${firstErr.message}\n\nFix it, render and look again, then reply with every block.`,
      })
    } catch (err) {
      throw new Error(`one designer failed after retry: ${err.message}`)
    }
  }
}

/**
 * Write a reply's preset and the orchestrator-owned files for its chassis.
 * @param {import('./run-state.js').RunState} state
 * @param {object} result
 */
async function applyReply(state, result) {
  const presetFile = { path: 'elements/preset.ts', content: result.presetTs }
  for (const p of await writeFiles([presetFile], {
    root: state.root,
    backup: state.originalBackup,
  })) {
    state.writtenPaths.add(p)
  }
  await writeChassisFiles(state, result, resolveChassis(result.chassisId))
}

/**
 * A valid reply through the Art Director phase's settle steps: the files
 * and codegen. The hero repeat check, which rejects a line used in the last
 * 30 days, is left out: the h1 is Doug's name every night (same words, new
 * form), and tonight's form, not its words, is what must differ. When codegen's retry brings a new
 * reply, its files are written again for its own chassis and codegen runs
 * once more on them. Throws when codegen fails after its retry.
 * @param {import('./run-state.js').RunState} state
 * @param {(extra: object) => ReturnType<typeof runOneDesigner>} ask
 * @param {object} result
 * @returns {Promise<object>} the settled reply
 */
async function settleReply(state, ask, result) {
  await applyReply(state, result)
  const settled = await settleCodegen(state, ask, result, resolveChassis(result.chassisId))
  // settleCodegen's retry wrote the new reply's preset with the first reply's
  // chassis files; write them for its own chassis and check codegen once more.
  if (settled !== result) await applyAndCheck(state, settled)
  await writeBriefArtifact(state, settled)
  return settled
}

/**
 * Write a reply that has already passed codegen, and run codegen on it again,
 * with no re-ask. Throws when codegen fails, which leaves nothing to ship.
 * @param {import('./run-state.js').RunState} state
 * @param {object} result
 */
async function applyAndCheck(state, result) {
  await applyReply(state, result)
  const codegen = validateCodegen({ root: state.root })
  if (!codegen.success) {
    throw new Error(
      `codegen failed on a reply that passed it before: ${codegen.error?.slice(0, 500)}`
    )
  }
}

/**
 * Fill `state.ad` from a settled reply, in the Art Director phase's shape.
 * @param {import('./run-state.js').RunState} state
 * @param {object} result
 */
async function fillAd(state, result) {
  const decl = await parseDeclarations(result)
  logDeclarations(result, decl)
  await warnOnColorScheme(result, null)
  state.ad = {
    result,
    chosenArchetype: result.archetype,
    chosenChassis: resolveChassis(result.chassisId),
    visualSpec: result.visualSpec,
    ...decl,
    tokenResult: {
      files: [{ path: 'elements/preset.ts', content: result.presetTs }],
      rationale: result.rationale,
      design_brief: result.designBrief,
      color_scheme: result.colorScheme,
    },
  }
}

/**
 * Screenshot and measure the page, as the mockup loop does each round, and
 * record the precheck. Returns the capture and its findings; a capture that
 * failed returns nulls, which ends the revisions.
 * @param {import('./run-state.js').RunState} state
 * @param {string} mockupPath
 * @param {number} round
 */
async function measureMockup(state, mockupPath, round) {
  const { captureHtmlFileScreenshot } = await import('../utils/snapshot.js')
  const { headerDecl } = state.ad
  let shot
  try {
    shot = await captureHtmlFileScreenshot(mockupPath, {
      width: 1440,
      height: 900,
      headerCrop: { placement: headerDecl.placement, heightPx: headerDecl.height_px },
    })
  } catch (err) {
    console.warn(`  mockup screenshot failed (non-blocking, no precheck): ${err.message}`)
    return { shot: null, findings: null }
  }
  const findings = precheckMockup(state, shot)
  if (shot.measured) {
    state.mockupMeasurableRounds.push({
      round,
      measured: shot.measured,
      measuredAt: new Date().toISOString(),
      ...(findings
        ? { precheck: findings.map(({ check, key, gap }) => ({ check, key, gap })) }
        : {}),
    })
  }
  recordPrecheck(state, round, findings)
  return { shot, findings }
}

/**
 * Whether measured faults send the page back for another round.
 * @param {Array<object>|null} findings
 * @param {Array<object>|null} previous
 * @param {number} round
 */
function shouldRevise(findings, previous, round) {
  if (!findings?.length) return false
  if (round >= MAX_PRECHECK_REVISIONS) {
    console.warn(`  [mockup-precheck] faults remain after ${round} revisions, shipping the page`)
    return false
  }
  if (!precheckMadeProgress(previous, findings)) {
    console.warn('  [mockup-precheck] no progress since the last round, shipping the page')
    return false
  }
  if (pastDeadline()) {
    console.warn('  [deadline] run budget exhausted, shipping the page')
    return false
  }
  return true
}

/**
 * One revision for measured faults. Returns the settled new reply, or null
 * when it failed, after putting the previous reply's files back.
 * @param {import('./run-state.js').RunState} state
 * @param {(extra: object) => ReturnType<typeof runOneDesigner>} ask
 * @param {object} current the settled reply the faults were measured on
 * @param {{ findings: object[], previous: object[]|null, folderDir: string }} faults
 */
async function revise(state, ask, current, { findings, previous, folderDir }) {
  noteRetry()
  try {
    const reply = await ask({
      purpose: 'revision',
      retryContext: `${formatPrecheckForDesigner(findings, { previous })}\n\nYour mockup is still in your folder. Fix these, render and look again, then reply with every block.`,
    })
    return await settleReply(state, ask, reply)
  } catch (err) {
    console.warn(
      `  one designer revision failed (non-blocking, keeping the last page): ${err.message}`
    )
    // Put back the page and the files the faults were measured on. The folder
    // gets the page too, so the next revision reads the page that shipped.
    // That page passed codegen once; if restoring it fails, the build itself
    // broke, and the phase should stop rather than ship a half-written page.
    await writeFile(path.join(folderDir, 'mockup.html'), current.mockupHtml, 'utf8')
    await applyAndCheck(state, current)
    await writeBriefArtifact(state, current)
    return null
  }
}

/**
 * Record what the designer made and what it reported as wrong with its inputs.
 * @param {import('./run-state.js').RunState} state
 * @param {object} result
 * @param {number} rounds
 * @param {number} t0
 */
function traceDesigner(state, result, rounds, t0) {
  if (result.problems) console.warn(`  [one-designer] reported problems: ${result.problems}`)
  state.trace.addStep({
    name: 'one-designer',
    phase: 1,
    input: { revisions: rounds },
    output: {
      hero_copy: result.heroCopy.slice(0, 200),
      composition: state.ad.chosenComposition,
      chassisId: state.ad.chosenChassis.id,
      specLength: result.visualSpec.length,
      mockupLength: result.mockupHtml.length,
      problems: result.problems.slice(0, 2000),
      form: result.form,
    },
    durationMs: Date.now() - t0,
  })
}

/**
 * The phase. Leaves `state.ad` and `state.design`.
 * @param {import('./run-state.js').RunState} state
 */
export async function runOneDesignerPhase(state) {
  const { root } = state
  console.log('\n[phase-1] One designer')
  if (pastDeadline()) {
    throw new Error('run budget exhausted before the one designer could start, nothing to ship')
  }
  const t0 = Date.now()
  const folder = await prepareDesignerFolder({ root, today: state.today })
  console.log(
    `  folder ${folder.dir}: ${folder.recent.length} recent nights, ${folder.floor.length} floor nights`
  )
  try {
    const ask = await prepareOneDesigner(state, folder)
    let result = await settleReply(state, ask, await askWithRetry(ask))
    await fillAd(state, result)
    console.log(`  composition: ${formatTuple(state.ad.chosenComposition).replace(/\n/g, ' | ')}`)

    const mockupPath = path.join(root, 'signals', 'today.mockup.html')
    let previous = null
    let round = 0
    let measured
    for (;;) {
      await writeFile(mockupPath, result.mockupHtml, 'utf8')
      measured = await measureMockup(state, mockupPath, round)
      if (!shouldRevise(measured.findings, previous, round)) break
      const next = await revise(state, ask, result, {
        findings: measured.findings,
        previous,
        folderDir: folder.dir,
      })
      if (!next) break
      result = next
      await fillAd(state, result)
      previous = measured.findings
      round++
    }
    traceDesigner(state, result, round, t0)

    state.design = {
      tokenContext: await readFile(path.join(root, 'elements/preset.ts'), 'utf8'),
      enrichedBrief: buildEnrichedBrief(state, 'Designer'),
      lessonsBlock: (await import('../utils/lessons.js')).buildLessonsBlock(
        path.join(root, 'archive'),
        { limit: 7 }
      ),
      chosenLane: ONE_DESIGNER_LANE,
      mockup: {
        mockupHtml: result.mockupHtml,
        interiorNotes: result.interiorNotes,
        rationale: result.rationale,
        patch: null,
      },
      mockupScreenshot: measured.shot,
    }
  } finally {
    await folder.cleanup()
  }
}
