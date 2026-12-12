import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import {
  formatRecentForms,
  isOwnerName,
  parseFormBlock,
  readCopyDeck,
  readRecentForms,
} from '../../scripts/utils/page-form.js'

describe('parseFormBlock', () => {
  it('reads the name and the idea', () => {
    expect(parseFormBlock('name: a ledger of years\nidea: Each project is a row.')).toEqual({
      name: 'a ledger of years',
      idea: 'Each project is a row.',
    })
  })

  it('is null without a name', () => {
    expect(parseFormBlock(undefined)).toBeNull()
    expect(parseFormBlock('idea: something')).toBeNull()
  })
})

describe('readRecentForms', () => {
  it('reads the nights before tonight that recorded a form, newest first', () => {
    const archive = mkdtempSync(path.join(os.tmpdir(), 'forms-'))
    const night = (date, form) => {
      const dir = path.join(archive, date, 'build-1')
      mkdirSync(dir, { recursive: true })
      if (form) writeFileSync(path.join(dir, 'form.json'), JSON.stringify(form))
    }
    night('2026-12-08', null)
    night('2026-12-09', { name: 'a ledger', idea: 'Rows.' })
    night('2026-12-10', { name: 'a map', idea: 'Aldie.' })
    night('2026-12-11', { name: 'tonight', idea: '' })
    expect(readRecentForms(archive, { before: '2026-12-11' })).toEqual([
      { date: '2026-12-10', name: 'a map', idea: 'Aldie.' },
      { date: '2026-12-09', name: 'a ledger', idea: 'Rows.' },
    ])
  })
})

describe('formatRecentForms', () => {
  it('lists the forms as data', () => {
    const text = formatRecentForms(
      [{ date: '2026-12-10', name: 'a map', idea: 'Aldie.' }],
      'ab12345f'
    )
    expect(text).toContain('<briefs-ab12345f>\n- 2026-12-10: a map. Aldie.\n</briefs-ab12345f>')
  })

  it('says when there are none', () => {
    expect(formatRecentForms([], 'ab12345f')).toContain('None recorded yet')
  })
})

describe('readCopyDeck', () => {
  it("carries Doug's name, statement and every project from app/content", () => {
    const deck = readCopyDeck(path.resolve(import.meta.dirname, '../..'))
    expect(deck).toContain("Name, the page's h1: Doug March")
    expect(deck).toContain('Statement: I work at the intersection')
    // Every top-level project, in order, and none of the titles nested in a
    // project's references.
    expect(deck.split('in this order:\n')[1].split('\n')).toEqual([
      '- Spaceman (Founder, 2018)',
      '- FishSticks (SaaS, 2025)',
      '- 15th Club (AI, 2025)',
      '- dougmar.ch (AI, 2026)',
      '- TeeTurn (Experiment, 2020)',
      '- Politweets (Experiment, 2008)',
      '- Twittertale (Experiment, 2008)',
    ])
  })
})

describe('isOwnerName', () => {
  it("takes Doug's name in any case and spacing, and nothing else", () => {
    expect(isOwnerName('Doug March')).toBe(true)
    expect(isOwnerName('DOUG  MARCH')).toBe(true)
    expect(isOwnerName('Ten years as Spaceman.')).toBe(false)
    expect(isOwnerName(undefined)).toBe(false)
  })
})
