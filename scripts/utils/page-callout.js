/**
 * The callout line the designer writes each night (Doug, 2026-12-13: "this
 * should not be rotating, this should be unique every day", taking its lead
 * from the day's signals the way version 1 did).
 *
 * The designer writes one line in a `===CALLOUT===` block. The orchestrator
 * stamps it into app/components/SiteCallout.tsx (site-callout.js), the
 * archive keeps it as `callout.txt` beside the build, and a missing or failed
 * line falls back to Doug's hand-written line in app/content/callout.ts.
 *
 * The line is the one piece of agent copy allowed to talk about the site, so
 * it is checked against every copy tell except self-reference.
 *
 * @module
 */
import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { findTells } from './copy-tells.js'
import { wrapAsData } from './data-boundary.js'
import { FORM_LOOKBACK } from './page-form.js'
import { readRecentBuilds } from './recent-builds.js'

export const CALLOUT_MIN_CHARS = 60
export const CALLOUT_MAX_CHARS = 240
export const CALLOUT_MAX_SENTENCES = 2

/**
 * The CALLOUT block as one line: whitespace collapsed, wrapping quotes cut.
 * @param {string|undefined} text
 * @returns {string|null} null when the block is missing or empty
 */
export function parseCalloutBlock(text) {
  if (!text) return null
  const line = text
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/^["“](.*)["”]$/, '$1')
    .trim()
  return line || null
}

/**
 * What is wrong with a callout line, as sentences for the designer's retry.
 * @param {string|null} line
 * @returns {string[]} empty when the line can ship
 */
export function calloutProblems(line) {
  if (!line) return ['reply missing ===CALLOUT=== with a line for the home callout']
  const problems = []
  if (line.length < CALLOUT_MIN_CHARS || line.length > CALLOUT_MAX_CHARS) {
    problems.push(
      `CALLOUT is ${line.length} characters; it must be ${CALLOUT_MIN_CHARS} to ${CALLOUT_MAX_CHARS}`
    )
  }
  const sentences = line.split(/(?<=[.!?])\s+(?=[A-Z0-9"“])/).filter(Boolean)
  if (sentences.length > CALLOUT_MAX_SENTENCES) {
    problems.push(
      `CALLOUT has ${sentences.length} sentences; it must have at most ${CALLOUT_MAX_SENTENCES}`
    )
  }
  if (/https?:\/\/|www\./i.test(line))
    problems.push('CALLOUT holds a URL; the band carries its own links')
  for (const hit of findTells(line)) {
    if (hit.tell === 'self-reference') continue
    problems.push(`CALLOUT has ${hit.label}. ${hit.fix}`)
  }
  return problems
}

/**
 * The callout lines of the nights before `before`, newest first, so tonight's
 * can be told apart from them. Nights that shipped the fixed line have no
 * `callout.txt` and are left out.
 * @param {string} archiveDir
 * @param {{ before: string, nights?: number }} opts
 * @returns {Array<{ date: string, line: string }>}
 */
export function readRecentCallouts(archiveDir, { before, nights = FORM_LOOKBACK }) {
  const lines = []
  for (const { date, buildDir } of readRecentBuilds(archiveDir, { lookbackDays: nights, before })) {
    const file = path.join(buildDir, 'callout.txt')
    if (!existsSync(file)) continue
    const line = readFileSync(file, 'utf8').trim()
    if (line) lines.push({ date, line })
  }
  return lines
}

/**
 * The recent callout lines, for the prompt. An earlier model run wrote them,
 * so they go inside a boundary tag (data-boundary.js).
 * @param {Array<{ date: string, line: string }>} lines
 * @param {string} boundaryId
 * @returns {string}
 */
export function formatRecentCallouts(lines, boundaryId) {
  const head = '## Callout lines the recent nights used'
  if (lines.length === 0) return `${head}\n\nNone recorded yet.`
  const list = lines.map((l) => `- ${l.date}: ${l.line}`).join('\n')
  return `${head}\n\nTonight's line is about today, and reads like none of these.\n\n${wrapAsData('briefs', list, boundaryId)}`
}
