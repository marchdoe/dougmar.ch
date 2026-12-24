import { describe, it, expect, afterEach } from 'vitest'
import {
  modelFor,
  isDevModelTier,
  parseModelOverride,
  PROD_MODELS,
  MODEL_IDS,
  MODEL_CATALOG,
  pricingFor,
  supportsAdaptiveThinking,
} from '../../scripts/utils/models.js'

const ENV_KEYS = ['PIPELINE_TIER', 'ANTHROPIC_API_KEY', 'MODEL_OVERRIDE']
const saved = {}
function setEnv(patch) {
  for (const k of ENV_KEYS) {
    saved[k] = process.env[k]
    delete process.env[k]
  }
  Object.assign(process.env, patch)
}
afterEach(() => {
  for (const k of ENV_KEYS) {
    if (saved[k] === undefined) delete process.env[k]
    else process.env[k] = saved[k]
  }
})

describe('model tier resolution', () => {
  it('defaults to DEV when no API key is present (local Max-plan run)', () => {
    setEnv({})
    expect(isDevModelTier()).toBe(true)
    expect(modelFor('mockup-designer')).toBe(MODEL_IDS.sonnet) // capped down from opus
  })

  it('defaults to PROD when an API key is present (CI / billed run)', () => {
    setEnv({ ANTHROPIC_API_KEY: 'sk-ant-test' })
    expect(isDevModelTier()).toBe(false)
    expect(modelFor('mockup-designer')).toBe(MODEL_IDS.opus) // full prod model
  })

  it('resolves react-engineer to the opus-5-6 trial tier in prod, capped to sonnet in dev', () => {
    setEnv({ PIPELINE_TIER: 'prod' })
    expect(modelFor('react-engineer')).toBe(MODEL_IDS['opus-5-6'])
    expect(modelFor('react-engineer')).toBe('claude-opus-5-6')
    setEnv({ PIPELINE_TIER: 'dev' })
    expect(modelFor('react-engineer')).toBe(MODEL_IDS.sonnet)
  })

  it('leaves art-director and mockup-designer on opus 4.8, not the react-engineer trial tier', () => {
    setEnv({ PIPELINE_TIER: 'prod' })
    expect(modelFor('art-director')).toBe('claude-opus-4-8')
    expect(modelFor('mockup-designer')).toBe('claude-opus-4-8')
  })

  it('PIPELINE_TIER=prod forces prod models even with no API key', () => {
    setEnv({ PIPELINE_TIER: 'prod' })
    expect(modelFor('mockup-designer')).toBe(MODEL_IDS.opus)
  })

  it('PIPELINE_TIER=dev forces dev cap even with an API key', () => {
    setEnv({ PIPELINE_TIER: 'dev', ANTHROPIC_API_KEY: 'sk-ant-test' })
    expect(modelFor('mockup-designer')).toBe(MODEL_IDS.sonnet)
  })

  it('caps the art director (opus in prod) to sonnet in dev', () => {
    setEnv({})
    expect(modelFor('art-director')).toBe(MODEL_IDS.sonnet)
    setEnv({ PIPELINE_TIER: 'prod' })
    expect(modelFor('art-director')).toBe(MODEL_IDS.opus)
  })

  it('leaves models already at or below the dev ceiling unchanged', () => {
    setEnv({}) // dev tier
    expect(modelFor('screenshot-critic')).toBe(MODEL_IDS.sonnet)
  })

  // Spec 11 1d: the mockup critic is a taste judge now; the floors it checked
  // on Haiku are measured in code (#671).
  it('mockup-critic resolves to opus-5-6 in prod and is capped to sonnet in dev', () => {
    setEnv({ PIPELINE_TIER: 'prod' })
    expect(PROD_MODELS['mockup-critic']).toBe('opus-5-6')
    expect(modelFor('mockup-critic')).toBe(MODEL_IDS['opus-5-6'])
    // screenshot-critic stays on sonnet
    expect(modelFor('screenshot-critic')).toBe(MODEL_IDS.sonnet)
    setEnv({})
    expect(modelFor('mockup-critic')).toBe(MODEL_IDS.sonnet)
  })

  it('falls back to sonnet for an unknown agent', () => {
    setEnv({ PIPELINE_TIER: 'prod' })
    expect(modelFor('who-dis')).toBe(MODEL_IDS.sonnet)
  })

  it('resolves every tier to an explicit model ID, never a bare alias', () => {
    setEnv({ PIPELINE_TIER: 'prod' })
    for (const agent of Object.keys(PROD_MODELS)) {
      expect(modelFor(agent)).toMatch(/^claude-/)
    }
  })

  it('exposes the prod model map for reference', () => {
    expect(PROD_MODELS['mockup-designer']).toBe('opus')
    expect(PROD_MODELS['art-director']).toBe('opus')
    expect(PROD_MODELS['react-engineer']).toBe('opus-5-6')
  })
})

describe('MODEL_OVERRIDE', () => {
  it('reads agent=tier pairs', () => {
    expect(parseModelOverride(undefined)).toEqual({})
    expect(parseModelOverride('  ')).toEqual({})
    expect(parseModelOverride('art-director=opus-5-6, mockup-designer = opus-5-6')).toEqual({
      'art-director': 'opus-5-6',
      'mockup-designer': 'opus-5-6',
    })
  })

  it('refuses an unknown agent, an unknown tier, a malformed pair and a repeat', () => {
    expect(() => parseModelOverride('art-directr=opus-5-6')).toThrow(/unknown agent "art-directr"/)
    expect(() => parseModelOverride('art-director=opus-5')).toThrow(/unknown tier "opus-5"/)
    expect(() => parseModelOverride('art-director=claude-opus-5-6')).toThrow(/unknown tier/)
    expect(() => parseModelOverride('art-director')).toThrow(/is not agent=tier/)
    expect(() => parseModelOverride('art-director=opus=x')).toThrow(/is not agent=tier/)
    expect(() => parseModelOverride('art-director=opus,art-director=opus-5-6')).toThrow(
      /named twice/
    )
  })

  it('moves only the named agents, without editing PROD_MODELS', () => {
    setEnv({
      PIPELINE_TIER: 'prod',
      MODEL_OVERRIDE: 'art-director=opus-5-6,mockup-designer=opus-5-6',
    })
    expect(modelFor('art-director')).toBe('claude-opus-5-6')
    expect(modelFor('mockup-designer')).toBe('claude-opus-5-6')
    // The critic keeps its own prod tier (opus-5-6 since spec 11 1d), not the override.
    expect(modelFor('mockup-critic')).toBe(MODEL_IDS[PROD_MODELS['mockup-critic']])
    expect(modelFor('react-engineer')).toBe('claude-opus-5-6')
    expect(modelFor('screenshot-critic')).toBe(MODEL_IDS.sonnet)
    expect(PROD_MODELS['art-director']).toBe('opus')
  })

  it('still caps an overridden agent in dev tier', () => {
    setEnv({ PIPELINE_TIER: 'dev', MODEL_OVERRIDE: 'art-director=opus-5-6' })
    expect(modelFor('art-director')).toBe(MODEL_IDS.sonnet)
  })

  it('throws from modelFor on a bad override rather than running the default', () => {
    setEnv({ PIPELINE_TIER: 'prod', MODEL_OVERRIDE: 'art-director=opus-9' })
    expect(() => modelFor('art-director')).toThrow(/unknown tier "opus-9"/)
  })
})

describe('MODEL_CATALOG', () => {
  it('prices every ID a tier can emit, and nothing else', () => {
    // Pricing used to sit in cost-ledger.js beside two IDs models.js never
    // emitted; bumping a tier made every call on the new model unpriceable
    // and the ledger marked it partial without a word.
    const emitted = Object.values(MODEL_IDS).sort()
    expect(Object.keys(MODEL_CATALOG).sort()).toEqual(emitted)
    for (const id of emitted) {
      const p = pricingFor(id)
      expect(p, `${id} has no price`).not.toBeNull()
      expect(p.input).toBeGreaterThan(0)
      expect(p.output).toBeGreaterThan(p.input)
    }
  })

  it('knows Haiku 4.5 rejects the thinking parameter', () => {
    expect(supportsAdaptiveThinking('claude-haiku-4-5')).toBe(false)
    expect(supportsAdaptiveThinking('claude-sonnet-5-6')).toBe(true)
    expect(supportsAdaptiveThinking('claude-opus-4-8')).toBe(true)
  })

  it('prices Opus 5.6 and knows its thinking is always on', () => {
    // Opus 5.6 rejects an explicit thinking:null/disabled with a 400 at every
    // effort, so the flag it reports here must never be false.
    expect(pricingFor('claude-opus-5-6')).toEqual({ input: 4, output: 20 })
    expect(supportsAdaptiveThinking('claude-opus-5-6')).toBe(true)
  })

  it('prices an unknown model to null, never zero', () => {
    expect(pricingFor('claude-from-the-future')).toBeNull()
  })
})
