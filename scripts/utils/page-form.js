/**
 * Same words, new form (Doug, 2026-12-11). Every night carries the same copy:
 * Doug's name, role, statement and work. What changes is the form, the way
 * the page shows those words: a ledger, a map, a scorecard, a single object.
 * The designer names tonight's form in a `===FORM===` block, the archive keeps
 * it as `form.json` beside the build, and the next nights read the last two
 * weeks of forms so they can pick another.
 *
 * @module
 */
import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { readRecentBuilds } from './recent-builds.js'
import { wrapAsData } from './data-boundary.js'

/** The repo this module lives in, where app/content is (as site-context.js reads it). */
const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')

/** How many recent nights' forms the designer sees. */
export const FORM_LOOKBACK = 14

/**
 * The FORM block's two lines.
 * @param {string|undefined} text `name: ...` and `idea: ...`
 * @returns {{ name: string, idea: string }|null} null when there is no name
 */
export function parseFormBlock(text) {
  if (!text) return null
  const field = (key) => text.match(new RegExp(`^${key}:\\s*(.+)$`, 'mi'))?.[1].trim() ?? ''
  const name = field('name')
  if (!name) return null
  return { name, idea: field('idea') }
}

/**
 * The forms of the nights before `before`, newest first. Nights from before
 * the form was recorded have no `form.json` and are left out.
 * @param {string} archiveDir
 * @param {{ before: string, nights?: number }} opts
 * @returns {Array<{ date: string, name: string, idea: string }>}
 */
export function readRecentForms(archiveDir, { before, nights = FORM_LOOKBACK }) {
  const forms = []
  for (const { date, buildDir } of readRecentBuilds(archiveDir, { lookbackDays: nights, before })) {
    const file = path.join(buildDir, 'form.json')
    if (!existsSync(file)) continue
    try {
      const form = JSON.parse(readFileSync(file, 'utf8'))
      if (form?.name) forms.push({ date, name: form.name, idea: form.idea ?? '' })
    } catch {
      // A malformed form.json is a night with no recorded form.
    }
  }
  return forms
}

/**
 * The recent forms, for the prompt. An earlier model run wrote them, so they
 * go inside a boundary tag (data-boundary.js).
 * @param {Array<{ date: string, name: string, idea: string }>} forms
 * @param {string} boundaryId
 * @returns {string}
 */
export function formatRecentForms(forms, boundaryId) {
  const head = '## Forms the recent nights used'
  if (forms.length === 0) {
    return `${head}\n\nNone recorded yet. The images in recent/ show what those nights looked like.`
  }
  const list = forms.map((f) => `- ${f.date}: ${f.name}. ${f.idea}`).join('\n')
  return `${head}\n\nTonight's form is none of these, and not a near relative of one.\n\n${wrapAsData('briefs', list, boundaryId)}`
}

/**
 * A string field of a TS object literal, single-quoted or double-quoted.
 * @param {string} src
 * @param {string} key
 */
function tsString(src, key) {
  const m = src.match(new RegExp(`${key}:\\s*(?:'((?:[^'\\\\]|\\\\.)*)'|"((?:[^"\\\\]|\\\\.)*)")`))
  return (m?.[1] ?? m?.[2] ?? '').replace(/\\(.)/g, '$1')
}

/**
 * Doug's name as app/content/about.ts spells it: every night's h1.
 * @param {string} [root] the repo, by default this module's own
 * @returns {string}
 */
export function ownerName(root = REPO_ROOT) {
  return tsString(readFileSync(path.join(root, 'app/content/about.ts'), 'utf8'), 'name')
}

/**
 * Whether a reply's h1 is Doug's name, ignoring case and spacing (a page
 * may set it in capitals).
 * @param {string|undefined} heroCopy
 * @param {string} [name]
 */
export function isOwnerName(heroCopy, name = ownerName()) {
  const norm = (s) => (s ?? '').replace(/\s+/g, ' ').trim().toLowerCase()
  return norm(heroCopy) === norm(name)
}

/**
 * The copy every night carries, read from app/content so it changes when
 * Doug edits his content and nowhere else.
 * @param {string} [root] the repo, by default this module's own
 * @returns {string}
 */
export function readCopyDeck(root = REPO_ROOT) {
  const about = readFileSync(path.join(root, 'app/content/about.ts'), 'utf8')
  const projects = readFileSync(path.join(root, 'app/content/projects.ts'), 'utf8')
  // Anchored on slug: a project's slug, title, type and year sit together,
  // and a looser match runs into the titles nested in a project's references.
  const work = [
    ...projects.matchAll(
      /slug:\s*'[^']+',\s*title:\s*'([^']+)',\s*type:\s*'([^']+)',\s*year:\s*(\d+)/g
    ),
  ].map((m) => `- ${m[1]} (${m[2]}, ${m[3]})`)
  return [
    '## The words (the same every night)',
    '',
    `- Name, the page's h1: ${tsString(about, 'name')}`,
    `- Role: ${tsString(about, 'role')}`,
    `- Statement: ${tsString(about, 'statement')}`,
    '- Links: "Work" (/work) and "About" (/about)',
    '- The work, every project, in this order:',
    ...work,
  ].join('\n')
}
