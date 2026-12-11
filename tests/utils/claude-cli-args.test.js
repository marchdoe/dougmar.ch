import { describe, expect, it } from 'vitest'
import { buildCliArgs } from '../../scripts/utils/claude-cli.js'

const base = { model: 'm', systemPrompt: 'sys', settingsPath: '/s.json' }
const flagValue = (args, flag) => args[args.indexOf(flag) + 1]

describe('buildCliArgs tool flags', () => {
  it('gives no tools by default, one turn', () => {
    const args = buildCliArgs(base)
    expect(flagValue(args, '--tools')).toBe('')
    expect(args).not.toContain('--allowedTools')
    expect(flagValue(args, '--max-turns')).toBe('1')
  })

  it('keeps the Read-only readableDir behaviour', () => {
    const args = buildCliArgs({ ...base, readableDir: '/tmp/x', maxTurns: 4 })
    expect(flagValue(args, '--tools')).toBe('Read')
    expect(flagValue(args, '--allowedTools')).toBe('Read')
    expect(flagValue(args, '--max-turns')).toBe('4')
  })

  it('emits tool names and the exact allowed entries for allowedTools', () => {
    const allowed = ['Read', 'Write', 'Bash(node render.mjs)']
    const args = buildCliArgs({
      ...base,
      readableDir: '/tmp/x',
      maxTurns: 8,
      allowedTools: allowed,
    })
    expect(flagValue(args, '--tools')).toBe('Read,Write,Bash')
    const i = args.indexOf('--allowedTools')
    expect(args.slice(i + 1, i + 4)).toEqual(allowed)
    expect(args).toContain('--strict-mcp-config')
    expect(flagValue(args, '--setting-sources')).toBe('')
  })

  it('emits --disallowedTools only when given', () => {
    expect(buildCliArgs(base)).not.toContain('--disallowedTools')
    const args = buildCliArgs({
      ...base,
      readableDir: '/tmp/x',
      allowedTools: ['Read', 'Edit(./mockup.html)', 'Bash(node render.mjs)'],
      disallowedTools: ['Edit(./render.mjs)'],
    })
    const i = args.indexOf('--disallowedTools')
    expect(args[i + 1]).toBe('Edit(./render.mjs)')
  })

  it('takes --tools from tools when a rule is spelled for another tool', () => {
    const args = buildCliArgs({
      ...base,
      readableDir: '/tmp/x',
      tools: ['Read', 'Write', 'Bash'],
      allowedTools: ['Read', 'Edit(./mockup.html)', 'Bash(node render.mjs)'],
    })
    expect(flagValue(args, '--tools')).toBe('Read,Write,Bash')
  })
})
