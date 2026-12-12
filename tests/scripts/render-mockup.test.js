import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { execFileSync } from 'node:child_process'
import { isAllowedRequest, prepareRenderTool, renderMockup } from '../../scripts/render-mockup.js'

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
    // The whole page: at least the fold, and as tall as the page runs.
    expect(
      pngSize(await fs.readFile(path.join(outDir, 'wide-full.png'))).height
    ).toBeGreaterThanOrEqual(900)
    expect(
      pngSize(await fs.readFile(path.join(outDir, 'phone-full.png'))).height
    ).toBeGreaterThanOrEqual(640)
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
      expect(tool.tools).toEqual(['Read', 'Write', 'Bash'])
      expect(tool.allowedTools).toEqual(['Read', 'Edit(./mockup.html)', 'Bash(node render.mjs)'])
      expect(tool.command).toBe('node render.mjs')
      // The agent can Write in this folder and run this file, so the file
      // itself must be read-only and refused to Write/Edit.
      expect((await fs.stat(path.join(work, 'render.mjs'))).mode & 0o222).toBe(0)
      expect(tool.disallowedTools).toEqual(['Edit(./render.mjs)'])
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

describe('what a rendered mockup may load', () => {
  const self = 'file:///tmp/work/mockup.html'

  it('allows the mockup itself and Google Fonts over https', () => {
    expect(isAllowedRequest(self, self)).toBe(true)
    expect(isAllowedRequest('https://fonts.googleapis.com/css2?family=Inter', self)).toBe(true)
    expect(isAllowedRequest('https://fonts.gstatic.com/s/inter/v1.woff2', self)).toBe(true)
  })

  it('refuses other local files and any other host', () => {
    expect(isAllowedRequest('file:///proc/self/environ', self)).toBe(false)
    expect(isAllowedRequest('file:///tmp/work/render.mjs', self)).toBe(false)
    expect(isAllowedRequest('https://example.com/?k=secret', self)).toBe(false)
    expect(isAllowedRequest('http://fonts.googleapis.com/css', self)).toBe(false)
    expect(isAllowedRequest('not a url', self)).toBe(false)
  })

  it('draws nothing from a local file the mockup frames', async () => {
    const work = await fs.mkdtemp(path.join(os.tmpdir(), 'render-frame-'))
    try {
      await fs.writeFile(
        path.join(work, 'secret.html'),
        '<body style="margin:0;background:#f00">SECRET</body>'
      )
      const white = '<body style="margin:0;background:#fff"></body>'
      const framed = `<body style="margin:0;background:#fff"><iframe src="file://${work}/secret.html" style="border:0;width:1440px;height:900px"></iframe></body>`
      await fs.writeFile(path.join(work, 'white.html'), white)
      await fs.writeFile(path.join(work, 'framed.html'), framed)
      const a = await renderMockup(path.join(work, 'white.html'), path.join(work, 'a'))
      const b = await renderMockup(path.join(work, 'framed.html'), path.join(work, 'b'))
      // Unfiltered, the frame paints the whole fold red; filtered, the fold is
      // the same white page pixel for pixel.
      expect(await fs.readFile(b.widePath)).toEqual(await fs.readFile(a.widePath))
    } finally {
      await fs.rm(work, { recursive: true, force: true })
    }
  }, 60_000)
})
