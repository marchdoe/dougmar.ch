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
import { findTells } from './copy-tells.js'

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
