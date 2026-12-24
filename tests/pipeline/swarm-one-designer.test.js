/**
 * The one designer's phase (Plan 14) run through the real swarm against a temp
 * root, with `ONE_DESIGNER=1`. The fake model call stands in for the agent:
 * it writes `mockup.html` into the folder the call was given, as the agent
 * does with its Edit permission, and answers in the Art Director's blocks.
 *
 * Same fakes as swarm.test.js.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it, vi } from 'vitest'
import { fixtureFor, mockFactories as m, runSwarm } from './swarm-harness.js'

vi.mock('../../scripts/utils/claude-cli.js', (o) => m['scripts/utils/claude-cli.js'](o))
vi.mock('../../scripts/utils/vision-router.js', (o) => m['scripts/utils/vision-router.js'](o))
vi.mock('../../scripts/utils/build-validator.js', (o) => m['scripts/utils/build-validator.js'](o))
vi.mock('../../scripts/utils/snapshot.js', (o) => m['scripts/utils/snapshot.js'](o))
vi.mock('../../scripts/utils/surface-gate.js', (o) => m['scripts/utils/surface-gate.js'](o))
vi.mock('../../scripts/utils/copy-gate.js', (o) => m['scripts/utils/copy-gate.js'](o))
vi.mock('../../scripts/utils/archiver.js', (o) => m['scripts/utils/archiver.js'](o))
vi.mock('../../scripts/seal-archive.js', (o) => m['scripts/seal-archive.js'](o))
vi.mock('../../scripts/utils/file-manager.js', (o) => m['scripts/utils/file-manager.js'](o))
vi.mock('node:child_process', (o) => m['node:child_process'](o))

/** The Art Director fixture's blocks the designer does not write. */
const DROPPED = ['SELF_CHECK', 'HERO_SOURCE', 'ARCHETYPE']

/**
 * The designer's reply: the Art Director fixture without the dropped blocks,
 * plus the blocks only the designer writes.
 * @param {{ problems?: string }} [opts]
 */
function designerReply({ problems = '' } = {}) {
  const parts = fixtureFor('art-director').split(/^(?====[A-Z_]+(?::[^=\n]+)?===$)/m)
  const kept = parts.filter((p) => !DROPPED.some((name) => p.startsWith(`===${name}===`)))
  // The one designer's h1 is always Doug's name.
  const named = kept.map((p) =>
    p.startsWith('===HERO_COPY===') ? '===HERO_COPY===\nDoug March\n\n' : p
  )
  return [
    named.join('').trimEnd(),
    '===INTERIOR_NOTES===\nAbout and work pages carry the ground and the type.',
    '===FORM===\nname: a scorecard\nidea: The work index reads as one round, hole by hole.',
    '===CALLOUT===\nA bogey-free 66 led the field this morning, so the same words went onto a scorecard in fairway green.',
    '===RATIONALE===\nTonight is about the round.',
    '===DESIGN_BRIEF===\nOne round, one number.',
    `===PROBLEMS===\n${problems}`,
  ].join('\n\n')
}

/** A page the fake agent writes, marked with its round. */
const page = (round) =>
  `<!doctype html><html lang="en"><body data-round="${round}"><h1>Hero</h1></body></html>`

/**
 * A fake agent turn: write the page into the call's folder, then answer.
 * @param {number} round
 * @param {{ problems?: string, write?: boolean }} [opts]
 */
const designerTurn =
  (round, { problems, write = true } = {}) =>
  (call) => {
    if (write) writeFileSync(path.join(call.options.readableDir, 'mockup.html'), page(round))
    return designerReply({ problems })
  }

function capture(round, canvas) {
  return {
    png: Buffer.from(`png:round-${round}`),
    jpeg: Buffer.from(`jpeg:round-${round}`),
    headerJpeg: Buffer.from(`jpeg:round-${round}-header`),
    mobileJpeg: Buffer.from(`jpeg:round-${round}-360`),
    measured: { canvas_utilization: canvas, color_coverage: 50, hero_px: 122 },
  }
}

/** Run the swarm with the switch on. */
function runOneDesigner(opts) {
  vi.stubEnv('ONE_DESIGNER', '1')
  return runSwarm(opts)
}

const read = (root, rel) => readFileSync(path.join(root, rel), 'utf8')

describe('ONE_DESIGNER=1', () => {
  it('runs one designer in place of the Art Director and the mockup loop', async () => {
    const run = await runOneDesigner({
      agents: { 'one-designer': [designerTurn(0, { problems: 'recent/ had no phone images.' })] },
    })

    expect(run.error).toBeNull()
    expect(run.calls.map((c) => c.agent)).toEqual([
      'one-designer',
      'react-engineer',
      'screenshot-critic',
    ])
  })

  it('calls the designer on Opus 5.6 in its own folder with the render tool', async () => {
    const run = await runOneDesigner({ agents: { 'one-designer': [designerTurn(0)] } })

    const [call] = run.callsFor('one-designer')
    expect(call.model).toBe('claude-opus-5-6')
    expect(call.options).toMatchObject({
      effort: 'high',
      maxTurns: 60,
      purpose: 'first',
      tools: ['Read', 'Write', 'Bash'],
      allowedTools: ['Read', 'Edit(./mockup.html)', 'Bash(node render.mjs)'],
      disallowedTools: ['Edit(./render.mjs)'],
    })
    const dir = call.options.readableDir
    expect(call.systemPrompt).toContain(`Your working folder is \`${dir}\``)
    expect(call.systemPrompt).toContain('node render.mjs')
    expect(call.systemPrompt).not.toMatch(/\{\{[A-Z_]+\}\}/)
    // The folder is removed when the phase ends.
    expect(existsSync(dir)).toBe(false)
  })

  it('hands the engineer the page from the folder and fills both state objects', async () => {
    const run = await runOneDesigner({ agents: { 'one-designer': [designerTurn(0)] } })

    expect(run.error).toBeNull()
    const engineer = run.callsFor('react-engineer')[0].userPrompt
    expect(engineer).toContain(page(0))
    expect(engineer).toContain('About and work pages carry the ground and the type.')
    expect(run.callsFor('screenshot-critic')[0].userPrompt).toContain(
      '## Visual Specification (from the Designer)'
    )
    expect(read(run.root, 'signals/today.mockup.html')).toBe(page(0))
    expect(read(run.root, 'signals/today.brief.md')).toContain('## Hero Copy')

    const artifacts = run.fakes.archive[0].artifacts
    expect(artifacts['mockup.html']).toBe(page(0))
    expect(JSON.parse(artifacts['lane.json'])).toEqual({ laneId: 'one-designer', register: 'open' })
    expect(JSON.parse(artifacts['composition.json'])).toHaveProperty('hero_object')
    expect(JSON.parse(artifacts['header.json'])).toHaveProperty('placement')
    expect(JSON.parse(artifacts['form.json'])).toEqual({
      name: 'a scorecard',
      idea: 'The work index reads as one round, hole by hole.',
    })
    expect(artifacts['callout.txt']).toBe(
      'A bogey-free 66 led the field this morning, so the same words went onto a scorecard in fairway green.\n'
    )
    expect(read(run.root, 'app/components/SiteCallout.tsx')).toContain(
      'const TODAY_LINE: string | null = "A bogey-free 66 led the field this morning, so the same words went onto a scorecard in fairway green."'
    )
  })

  it('puts the PROBLEMS block in the trace', async () => {
    const run = await runOneDesigner({
      agents: { 'one-designer': [designerTurn(0, { problems: 'recent/ had no phone images.' })] },
    })

    const step = run.trace.steps.find((s) => s.name === 'one-designer')
    expect(step.output.problems).toBe('recent/ had no phone images.')
  })

  it('asks once more with the reason when the designer wrote no mockup', async () => {
    const run = await runOneDesigner({
      agents: { 'one-designer': [designerTurn(0, { write: false }), designerTurn(1)] },
    })

    expect(run.error).toBeNull()
    const [, retry] = run.callsFor('one-designer')
    expect(retry.options.purpose).toBe('retry')
    expect(retry.userPrompt).toContain("no mockup.html in the designer's folder")
    expect(read(run.root, 'signals/today.mockup.html')).toBe(page(1))
  })

  it('asks again for a callout line that fails its check', async () => {
    const dashed = (call) => {
      writeFileSync(path.join(call.options.readableDir, 'mockup.html'), page(0))
      return designerReply().replace('this morning, so', 'this morning — so')
    }
    const run = await runOneDesigner({ agents: { 'one-designer': [dashed, designerTurn(1)] } })

    expect(run.error).toBeNull()
    const [, retry] = run.callsFor('one-designer')
    expect(retry.options.purpose).toBe('block-retry')
    expect(retry.userPrompt).toContain('CALLOUT has em dash')
    expect(retry.userPrompt).toContain('return only ===CALLOUT===')
    expect(run.fakes.archive[0].artifacts['callout.txt']).toBe(
      'A bogey-free 66 led the field this morning, so the same words went onto a scorecard in fairway green.\n'
    )
  })

  it('ships the fixed line when the retry still has no callout', async () => {
    const noCallout = (round) => (call) => {
      writeFileSync(path.join(call.options.readableDir, 'mockup.html'), page(round))
      return designerReply().replace(/===CALLOUT===\n[^\n]*\n\n/, '')
    }
    const run = await runOneDesigner({ agents: { 'one-designer': [noCallout(0), noCallout(1)] } })

    expect(run.error).toBeNull()
    expect(run.fakes.archive[0].artifacts['callout.txt']).toBeNull()
    expect(read(run.root, 'app/components/SiteCallout.tsx')).toContain(
      'const TODAY_LINE: string | null = null'
    )
  })

  it('asks again when the h1 is a slogan, not his name', async () => {
    const slogan = (call) => {
      writeFileSync(path.join(call.options.readableDir, 'mockup.html'), page(0))
      return designerReply().replace(
        '===HERO_COPY===\nDoug March',
        '===HERO_COPY===\nTen years as Spaceman.'
      )
    }
    const run = await runOneDesigner({ agents: { 'one-designer': [slogan, designerTurn(1)] } })

    expect(run.error).toBeNull()
    const [, retry] = run.callsFor('one-designer')
    expect(retry.userPrompt).toContain(`HERO_COPY must be Doug's name`)
    expect(read(run.root, 'signals/today.mockup.html')).toBe(page(1))
  })

  it('asks for a rejected describing block alone and splices it in', async () => {
    const badMotion = (call) => {
      writeFileSync(path.join(call.options.readableDir, 'mockup.html'), page(0))
      return designerReply().replace(/^entrance: \w+$/m, 'entrance: bounce')
    }
    const run = await runOneDesigner({
      agents: {
        'one-designer': [badMotion, '===MOTION===\nentrance: none\nground: static\nreveal: none\n'],
      },
    })

    expect(run.error).toBeNull()
    const [, blockCall] = run.callsFor('one-designer')
    expect(blockCall.options.purpose).toBe('block-retry')
    expect(blockCall.userPrompt).toContain('return only ===MOTION===')
    // The page stands, so the block retry gets no tools to change it with.
    expect(blockCall.options.readableDir).toBeUndefined()
    expect(blockCall.options.allowedTools).toBeUndefined()
    expect(JSON.parse(run.fakes.archive[0].artifacts['motion.json'])).toMatchObject({
      entrance: 'none',
    })
    expect(read(run.root, 'signals/today.mockup.html')).toBe(page(0))
  })

  it('sends the page back with the precheck findings, then ships the revision', async () => {
    const run = await runOneDesigner({
      agents: { 'one-designer': [designerTurn(0), designerTurn(1)] },
      mockupCapture: [capture(0, 40), capture(1, 90)],
    })

    expect(run.error).toBeNull()
    const [, revision] = run.callsFor('one-designer')
    expect(revision.options.purpose).toBe('revision')
    expect(revision.userPrompt).toContain('measured 40% at 1440x900')
    expect(run.verdicts.filter((v) => v.critic === 'mockup-precheck')).toMatchObject([
      { round: 0, verdict: 'REVISE' },
      { round: 1, verdict: 'APPROVE' },
    ])
    expect(run.verdicts.some((v) => v.critic === 'mockup-critic')).toBe(false)
    expect(run.callsFor('react-engineer')[0].userPrompt).toContain(page(1))
  })

  it('keeps the folder page on the tape, so a resume needs no folder', async () => {
    const first = await runOneDesigner({ agents: { 'one-designer': [designerTurn(3)] } })
    const { recordedCalls } = await import('../../scripts/utils/call-tape.js')
    const tape = recordedCalls().filter((e) => e.agent === 'one-designer')
    expect(first.error).toBeNull()
    expect(tape[0].text).toContain(`===FILE:mockup.html===\n${page(3)}`)

    const resumed = await runOneDesigner({ tape })
    expect(resumed.error).toBeNull()
    expect(resumed.callsFor('one-designer')).toHaveLength(0)
    expect(resumed.callsFor('react-engineer')[0].userPrompt).toContain(page(3))
  })

  it('keeps the measured page when a revision is rejected', async () => {
    const scriptPage = (call) => {
      writeFileSync(path.join(call.options.readableDir, 'mockup.html'), '<script>x()</script>')
      return designerReply()
    }
    const run = await runOneDesigner({
      agents: { 'one-designer': [designerTurn(0), scriptPage] },
      mockupCapture: [capture(0, 40)],
    })

    expect(run.error).toBeNull()
    expect(run.callsFor('one-designer').map((c) => c.options.purpose)).toEqual([
      'first',
      'revision',
    ])
    expect(read(run.root, 'signals/today.mockup.html')).toBe(page(0))
    expect(run.callsFor('react-engineer')[0].userPrompt).toContain(page(0))
  })

  it('stops after two revisions and ships the last page', async () => {
    const run = await runOneDesigner({
      agents: { 'one-designer': [designerTurn(0), designerTurn(1), designerTurn(2)] },
      mockupCapture: [capture(0, 30), capture(1, 50), capture(2, 70)],
    })

    expect(run.error).toBeNull()
    expect(run.callsFor('one-designer')).toHaveLength(3)
    expect(run.callsFor('react-engineer')[0].userPrompt).toContain(page(2))
  })
})

describe('both arms', () => {
  it('archive the same artifacts, plus the form only the one designer names', async () => {
    const present = (run) =>
      Object.entries(run.fakes.archive[0].artifacts)
        .filter(([, v]) => v !== null && v !== undefined)
        .map(([k]) => k)
        .sort()
    const oneDesigner = await runOneDesigner({ agents: { 'one-designer': [designerTurn(0)] } })
    expect(oneDesigner.error).toBeNull()
    // The fakes are shared between runs, so read this arm's list before the
    // next run replaces it.
    const oneDesignerArtifacts = present(oneDesigner)
    vi.unstubAllEnvs()
    const artDirector = await runSwarm()

    expect(artDirector.error).toBeNull()
    expect(oneDesignerArtifacts).toEqual(
      [...present(artDirector), 'callout.txt', 'form.json'].sort()
    )
  })
})

describe('without ONE_DESIGNER', () => {
  it('runs the Art Director and the mockup loop as before', async () => {
    const run = await runSwarm()

    expect(run.error).toBeNull()
    expect(run.callsFor('one-designer')).toHaveLength(0)
    expect(run.calls.map((c) => c.agent).slice(0, 3)).toEqual([
      'art-director',
      'mockup-designer',
      'mockup-critic',
    ])
  })
})
