import { describe, it, expect } from 'vitest'
import {
  AGENT_BUDGETS,
  DEFAULT_AGENT_BUDGET,
  STEP_BUDGETS,
  budgetFor,
} from '../../scripts/utils/budgets.js'
import { PROD_MODELS } from '../../scripts/utils/models.js'

describe('AGENT_BUDGETS', () => {
  it('has an entry for every agent the pipeline runs', () => {
    for (const agent of Object.keys(PROD_MODELS)) {
      expect(AGENT_BUDGETS, `${agent} has no budget`).toHaveProperty(agent)
    }
  })

  it('keeps every stall window inside its hard timeout, or the stall check can never fire', () => {
    // claude-cli.js once defaulted stall to 900000 against a 600000 timeout,
    // which made the stall check unreachable for every caller that did not
    // override it.
    for (const [agent, b] of Object.entries({ ...AGENT_BUDGETS, default: DEFAULT_AGENT_BUDGET })) {
      expect(
        b.stallTimeoutMs,
        `${agent}: stall ${b.stallTimeoutMs} >= timeout ${b.timeoutMs}`
      ).toBeLessThan(b.timeoutMs)
    }
  })

  it('falls back to the default for an unknown agent', () => {
    expect(budgetFor('not-an-agent')).toBe(DEFAULT_AGENT_BUDGET)
  })

  it('preserves the values each call site carried before they were gathered', () => {
    expect(budgetFor('art-director')).toEqual({ timeoutMs: 1_500_000, stallTimeoutMs: 480_000 })
    expect(budgetFor('mockup-designer')).toEqual({ timeoutMs: 1_800_000, stallTimeoutMs: 480_000 })
    expect(budgetFor('react-engineer')).toEqual({
      timeoutMs: 1_800_000,
      stallTimeoutMs: 480_000,
      effort: 'high',
    })
  })

  // 2026-09-22: one-week Opus 5.5 trial for react-engineer (see models.js).
  // effort is the CLI's `--effort` lever, plumbed through callAgent() in
  // design-agents.js. Plan 14's one designer runs at the same level, and the
  // screenshot critic since Sonnet 5.6 (2026-12-24), which defaults to
  // `medium` where Sonnet 5 ran at `high`. It must stay off every other
  // agent's budget.
  it('sets effort only on react-engineer, the one designer and the screenshot critic', () => {
    const withEffort = ['react-engineer', 'one-designer', 'screenshot-critic']
    for (const agent of withEffort) expect(budgetFor(agent).effort, agent).toBe('high')
    for (const agent of Object.keys(AGENT_BUDGETS).filter((a) => !withEffort.includes(a))) {
      expect(budgetFor(agent), agent).not.toHaveProperty('effort')
    }
  })

  // #486 capped both vision critics at 6000. The screenshot critic is Sonnet 5.6
  // with adaptive thinking, which counts against max_tokens: 28 of 50 recorded
  // calls stopped at exactly 6000 with no verdict (#570), so it went back to
  // 16000, then to 32000 when half its re-judges stopped at that (#791). The
  // mockup critic went to 16000 when it moved from Haiku to Opus 5.5 (spec 11
  // 1d), which thinks the same way. react-engineer, the only other
  // agent that reaches callVisionAgent's sibling paths, is deliberately left
  // without this key.
  it('gives the thinking critic room to think, and leaves the engineer alone', () => {
    expect(budgetFor('mockup-critic')).toEqual({
      timeoutMs: 600_000,
      stallTimeoutMs: 300_000,
      maxTokens: 16_000,
    })
    expect(budgetFor('screenshot-critic')).toEqual({
      timeoutMs: 600_000,
      stallTimeoutMs: 300_000,
      maxTokens: 32_000,
      effort: 'high',
    })
    expect(budgetFor('react-engineer')).not.toHaveProperty('maxTokens')
  })
})

describe('STEP_BUDGETS', () => {
  it('are all positive milliseconds', () => {
    for (const [k, v] of Object.entries(STEP_BUDGETS)) {
      expect(Number.isInteger(v) && v > 0, `${k}=${v}`).toBe(true)
    }
  })
})
