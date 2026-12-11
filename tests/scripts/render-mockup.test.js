import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { renderMockup } from '../../scripts/render-mockup.js'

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
})
