import { existsSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import {
  assembleOneDesignerSystemPrompt,
  buildOneDesignerUserPrompt,
  formatCopyCheck,
  formatFolderImages,
  mockupFromReply,
  prepareDesignerFolder,
  withFolderMockup,
} from '../../../scripts/agents/one-designer.js'
import { parseDelimiterResponse } from '../../../scripts/utils/delimiter-parser.js'
import { tempDir, tempRepoRoot, writeUnder } from '../../helpers/tmp.js'

const FILL = {
  workdir: '/tmp/one-designer-x',
  renderCommand: 'node render.mjs',
  chassisSelectionFacts: 'FACTS',
  semanticColorContract: 'CONTRACT',
}

describe('assembleOneDesignerSystemPrompt', () => {
  it('fills every placeholder it owns', () => {
    const raw =
      'Folder {{WORKDIR}}, run {{RENDER_COMMAND}}, {{TIME_BUDGET_MIN}} minutes. {{CHASSIS_SELECTION_FACTS}} {{SEMANTIC_COLOR_CONTRACT}} {{WORKDIR}}/recent'
    expect(assembleOneDesignerSystemPrompt(raw, FILL)).toBe(
      'Folder /tmp/one-designer-x, run node render.mjs, 25 minutes. FACTS CONTRACT /tmp/one-designer-x/recent'
    )
  })

  it('throws when the prompt lost a placeholder', () => {
    expect(() => assembleOneDesignerSystemPrompt('{{WORKDIR}} only', FILL)).toThrow(
      /missing its \{\{RENDER_COMMAND\}\} placeholder/
    )
  })

  it('fills the real prompt completely', () => {
    const raw = readFileSync(
      path.resolve(import.meta.dirname, '../../../scripts/prompts/one-designer.md'),
      'utf8'
    )
    const text = assembleOneDesignerSystemPrompt(raw, FILL)
    const left = [...text.matchAll(/\{\{([A-Z_]+)\}\}/g)].map((m) => m[1])
    // The rest are loadPrompt's (viewport, type floors, data boundary).
    expect(new Set(left)).toEqual(
      new Set(['DATA_BOUNDARY_RULE', 'NARROW_PX', 'SMALL_COPY_FLOOR_PX', 'SMALL_TEXT_FLOOR_PX'])
    )
  })
})

describe('mockupFromReply', () => {
  it('takes the last mockup.html block, which is the folder copy', () => {
    const parsed = parseDelimiterResponse(
      '===HERO_COPY===\nHi\n\n===FILE:mockup.html===\n<p>pasted</p>\n\n===FILE:mockup.html===\n<p>folder</p>\n'
    )
    expect(mockupFromReply(parsed)).toBe('<p>folder</p>')
  })

  it('rejects a missing page and a page with script', () => {
    expect(() => mockupFromReply(parseDelimiterResponse('===HERO_COPY===\nHi\n'))).toThrow(
      /no mockup.html/
    )
    expect(() =>
      mockupFromReply(parseDelimiterResponse('===FILE:mockup.html===\n<script>x()</script>\n'))
    ).toThrow(/<script>/)
  })
})

describe('withFolderMockup', () => {
  it('adds the folder page after the blocks, where the parser finds it', async () => {
    const dir = await tempDir('one-designer-')
    writeUnder(dir, 'mockup.html', '<html lang="en"></html>\n')
    const text = await withFolderMockup(dir, '===HERO_COPY===\nHi\n\n===PROBLEMS===\nnone\n')
    const parsed = parseDelimiterResponse(text)
    expect(parsed.problems).toBe('none')
    expect(parsed.files).toEqual([{ path: 'mockup.html', content: '<html lang="en"></html>' }])
  })

  it('returns the reply alone when the folder has no page', async () => {
    const dir = await tempDir('one-designer-')
    expect(await withFolderMockup(dir, 'reply')).toBe('reply')
  })
})

describe('the PROBLEMS block', () => {
  it('ends a FILE block before it', () => {
    const parsed = parseDelimiterResponse(
      '===FILE:elements/preset.ts===\nexport const x = 1\n\n===PROBLEMS===\nThe render failed once.\n'
    )
    expect(parsed.files[0].content).toBe('export const x = 1')
    expect(parsed.problems).toBe('The render failed once.')
  })
})

describe('prepareDesignerFolder', () => {
  it('copies the recent and floor captures and writes the read-only render shim', async () => {
    const root = await tempRepoRoot()
    for (const date of ['2026-12-09', '2026-12-10']) {
      writeUnder(root, `archive/${date}/build-1/screenshot.png`, `png ${date}`)
      writeUnder(root, `archive/${date}/build-1/screenshot-mobile.jpg`, `jpg ${date}`)
    }
    writeUnder(root, 'references/own-2026-06-13.png', 'floor png')
    writeUnder(
      root,
      'references/index.yml',
      'references:\n  - file: own-2026-06-13.png\n    tier: floor\n    description: "FLOOR: the split."\n'
    )

    const folder = await prepareDesignerFolder({ root, today: '2026-12-10' })
    try {
      // Tonight is never in its own history.
      expect(folder.recent).toEqual([
        { date: '2026-12-09', files: ['2026-12-09-1440.png', '2026-12-09-phone.jpg'] },
      ])
      expect(folder.floor).toEqual([
        { date: '2026-06-13', description: 'FLOOR: the split.', files: ['2026-06-13-1440.png'] },
      ])
      expect(readFileSync(path.join(folder.dir, 'recent/2026-12-09-1440.png'), 'utf8')).toBe(
        'png 2026-12-09'
      )
      expect(statSync(path.join(folder.dir, 'render.mjs')).mode & 0o222).toBe(0)
      expect(folder.renderTool.command).toBe('node render.mjs')
    } finally {
      await folder.cleanup()
    }
    expect(existsSync(folder.dir)).toBe(false)
  })
})

describe('buildOneDesignerUserPrompt', () => {
  const ctx = {
    boundaryId: 'a1b2c3d4',
    signals: { date: '2026-12-10', weather: { summary: 'Cold' } },
    contentSummary: 'CONTENT',
    workRecords: 'RECORDS',
    chassisCatalogBlock: 'CATALOGUE',
    brandContract: '## Brand Contract',
    brandSvg: '<svg id="original"/>',
    brandMonoSvg: '<svg id="mono"/>',
    tasteMemoryBlock: '## Owner Taste Memory',
    voiceBlock: '## Owner Voice',
    copyDeck: '## The words (the same every night)',
    recentForms: '## Forms the recent nights used',
    folderImages: formatFolderImages({
      recent: [{ date: '2026-12-09', files: ['2026-12-09-1440.png'] }],
      floor: [],
    }),
  }

  it('puts taste and voice first and the signals inside their boundary', () => {
    const prompt = buildOneDesignerUserPrompt(ctx)
    expect(prompt.indexOf('## Owner Taste Memory')).toBe(0)
    expect(prompt).toContain('<signals-a1b2c3d4>')
    expect(prompt).toContain('- 2026-12-09: recent/2026-12-09-1440.png')
    expect(prompt).toContain('<svg id="original"/>')
    expect(prompt).toContain('<svg id="mono"/>')
  })

  it('carries the words and the recent forms, and no recent hero lines', () => {
    const prompt = buildOneDesignerUserPrompt(ctx)
    expect(prompt).toContain('## The words (the same every night)')
    expect(prompt).toContain('## Forms the recent nights used')
    expect(prompt).not.toContain('Lines the site has led with')
  })

  it('carries the copy check words', () => {
    expect(formatCopyCheck()).toContain('tapestry')
    expect(buildOneDesignerUserPrompt(ctx)).toContain(formatCopyCheck())
  })
})
