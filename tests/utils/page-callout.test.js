import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { afterEach, describe, expect, it } from 'vitest'
import {
  CALLOUT_MAX_CHARS,
  calloutProblems,
  formatRecentCallouts,
  parseCalloutBlock,
  readRecentCallouts,
} from '../../scripts/utils/page-callout.js'

const GOOD =
  'The Pistons won 110–93 and Aldie is 48° and sunny, so this site went onto an engineering drawing in Pistons red.'

describe('parseCalloutBlock', () => {
  it('joins a wrapped block into one line and drops wrapping quotes', () => {
    expect(parseCalloutBlock('"The Pistons won\n  110–93 today."\n')).toBe(
      'The Pistons won 110–93 today.'
    )
  })

  it('is null for a missing or empty block', () => {
    expect(parseCalloutBlock(undefined)).toBeNull()
    expect(parseCalloutBlock('  \n ')).toBeNull()
  })
})

describe('calloutProblems', () => {
  it('passes a line about the site, which is the one place that is allowed', () => {
    expect(calloutProblems(GOOD)).toEqual([])
  })

  it('asks for the block when it is missing', () => {
    expect(calloutProblems(null)).toEqual([expect.stringContaining('===CALLOUT===')])
  })

  it('holds the length and the sentence count', () => {
    expect(calloutProblems('Too short.')[0]).toMatch(/10 characters/)
    expect(calloutProblems(`${'a'.repeat(CALLOUT_MAX_CHARS)} b.`)[0]).toMatch(/must be 60 to 240/)
    expect(
      calloutProblems(
        'One sentence here today. Two sentences here now. Three is one too many for it.'
      )
    ).toEqual([expect.stringContaining('3 sentences')])
  })

  it('keeps every other copy tell', () => {
    const problems = calloutProblems(
      'A vibrant morning in Aldie — so the words became a weather log for the day.'
    )
    expect(problems.join(' ')).toMatch(/vibrant/)
    expect(problems.join(' ')).toMatch(/em dash/)
  })

  it('refuses a URL', () => {
    expect(calloutProblems(`${GOOD.slice(0, 80)} https://example.com`).join(' ')).toMatch(/URL/)
  })
})

describe('recent callouts', () => {
  let dir
  afterEach(() => dir && rmSync(dir, { recursive: true, force: true }))

  it('lists the earlier nights that wrote a line, newest first, inside a boundary', () => {
    dir = mkdtempSync(path.join(tmpdir(), 'callouts-'))
    for (const [date, line] of [
      ['2026-12-11', 'Pistons by seventeen.'],
      ['2026-12-12', null],
      ['2026-12-13', 'Overcast and 52°.'],
      ['2026-12-14', 'Tonight, not before.'],
    ]) {
      const build = path.join(dir, date, 'build-1')
      mkdirSync(build, { recursive: true })
      writeFileSync(path.join(build, 'build.json'), '{}')
      if (line) writeFileSync(path.join(build, 'callout.txt'), `${line}\n`)
    }
    const lines = readRecentCallouts(dir, { before: '2026-12-14' })
    expect(lines).toEqual([
      { date: '2026-12-13', line: 'Overcast and 52°.' },
      { date: '2026-12-11', line: 'Pistons by seventeen.' },
    ])
    const text = formatRecentCallouts(lines, 'a1b2c3d4')
    expect(text).toContain('reads like none of these')
    expect(text).toContain('- 2026-12-13: Overcast and 52°.')
  })

  it('says so when no night has a line yet', () => {
    expect(formatRecentCallouts([], 'a1b2c3d4')).toContain('None recorded yet.')
  })
})
