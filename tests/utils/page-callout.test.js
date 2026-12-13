import { describe, expect, it } from 'vitest'
import {
  CALLOUT_MAX_CHARS,
  calloutProblems,
  parseCalloutBlock,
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
