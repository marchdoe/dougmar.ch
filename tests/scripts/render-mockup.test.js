import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { execFileSync } from 'node:child_process'
import { prepareRenderTool, renderMockup } from '../../scripts/render-mockup.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const FIXTURE = path.join(__dirname, '../fixtures/render-mockup/mockup.html')

const pngSize = (buf) => ({ width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) })

describe('renderMockup', () => {
  let outDir
  beforeAll(async () => {
    outDir = await fs.mkdtemp(path.join(os.tmpdir(), 'render-mockup-'))
  })
  afterAll(async () => {
    await fs.rm(outDir, { recursive: true, force: true })
  })

  it('writes wide.png at 1440 and phone.png at 360', async () => {
    const { widePath, phonePath } = await renderMockup(FIXTURE, outDir)
    expect(widePath).toBe(path.join(outDir, 'wide.png'))
    expect(phonePath).toBe(path.join(outDir, 'phone.png'))
    expect(pngSize(await fs.readFile(widePath))).toEqual({ width: 1440, height: 900 })
    expect(pngSize(await fs.readFile(phonePath))).toEqual({ width: 360, height: 640 })
  }, 60_000)

  it('names the file in the error when the mockup is missing', async () => {
    await expect(renderMockup(path.join(outDir, 'nope.html'), outDir)).rejects.toThrow(
      /mockup not found: .*nope\.html/
    )
  })

  it('prepareRenderTool writes a shim that renders ./mockup.html', async () => {
    const work = await fs.mkdtemp(path.join(os.tmpdir(), 'render-shim-'))
    try {
      const tool = await prepareRenderTool(work)
      expect(tool.allowedTools).toEqual(['Read', 'Write', 'Bash(node render.mjs)'])
      expect(tool.command).toBe('node render.mjs')
      // The agent can Write in this folder and run this file, so the file
      // itself must be read-only and refused to Write/Edit.
      expect((await fs.stat(path.join(work, 'render.mjs'))).mode & 0o222).toBe(0)
      expect(tool.disallowedTools).toEqual(
        expect.arrayContaining(['Write(render.mjs)', 'Edit(render.mjs)'])
      )
      await fs.copyFile(FIXTURE, path.join(work, 'mockup.html'))
      const out = execFileSync('node', ['render.mjs'], { cwd: work, encoding: 'utf8' })
      const [wide, phone] = out.trim().split('\n')
      expect(await fs.realpath(wide)).toBe(await fs.realpath(path.join(work, 'render/wide.png')))
      expect(pngSize(await fs.readFile(phone))).toEqual({ width: 360, height: 640 })
    } finally {
      await fs.rm(work, { recursive: true, force: true })
    }
  }, 60_000)

  it('the shim exits 1 with a message when mockup.html is missing', async () => {
    const work = await fs.mkdtemp(path.join(os.tmpdir(), 'render-shim-'))
    try {
      await prepareRenderTool(work)
      let err
      try {
        execFileSync('node', ['render.mjs'], { cwd: work, encoding: 'utf8', stdio: 'pipe' })
      } catch (e) {
        err = e
      }
      expect(err?.status).toBe(1)
      expect(err?.stderr).toMatch(/render failed: mockup not found/)
    } finally {
      await fs.rm(work, { recursive: true, force: true })
    }
  })
})
