#!/usr/bin/env node
/**
 * Render one HTML mockup at 1440 and at 360 for an agent to look at.
 *
 * Usage: node scripts/render-mockup.js <html-path> <outdir>
 *
 * Writes `<outdir>/wide.png` (the 1440x900 first fold) and
 * `<outdir>/phone.png` (the 360x640 first fold) and prints the two absolute
 * paths, one per line. Exits non-zero with a message on stderr when the file
 * is missing or a capture fails.
 *
 * The designer agent calls this through the CLI's Bash tool (see
 * `renderToolAllowedTools` in utils/claude-cli.js), so the output is paths
 * only: the agent opens the images with Read.
 */
import fs from 'node:fs/promises'
import path from 'node:path'
import { isMain } from './utils/cli.js'
import { CRITIC_MOBILE_VIEWPORT, captureHtmlFileScreenshot } from './utils/snapshot.js'

/** The phone first fold: 360 wide, 640 tall. */
const PHONE_FOLD = { width: CRITIC_MOBILE_VIEWPORT.width, height: 640 }

/**
 * @param {string} htmlPath
 * @param {string} outDir
 * @returns {Promise<{ widePath: string, phonePath: string }>}
 */
export async function renderMockup(htmlPath, outDir) {
  const file = path.resolve(htmlPath)
  const dir = path.resolve(outDir)
  await fs.access(file).catch(() => {
    throw new Error(`mockup not found: ${file}`)
  })
  await fs.mkdir(dir, { recursive: true })

  const { png } = await captureHtmlFileScreenshot(file, { width: 1440, height: 900 })
  const widePath = path.join(dir, 'wide.png')
  await fs.writeFile(widePath, png)

  const { chromium } = await import('playwright')
  const browser = await chromium.launch({ headless: true })
  try {
    const page = await browser.newPage({ viewport: { ...PHONE_FOLD } })
    await page.goto(`file://${file}`, { waitUntil: 'networkidle' })
    await page.waitForTimeout(1000) // fonts
    const phonePath = path.join(dir, 'phone.png')
    await fs.writeFile(phonePath, await page.screenshot({ type: 'png', fullPage: false }))
    return { widePath, phonePath }
  } finally {
    await browser.close()
  }
}

if (isMain(import.meta.url)) {
  const [htmlPath, outDir] = process.argv.slice(2)
  if (!htmlPath || !outDir) {
    console.error('usage: node scripts/render-mockup.js <html-path> <outdir>')
    process.exit(2)
  }
  try {
    const { widePath, phonePath } = await renderMockup(htmlPath, outDir)
    console.log(widePath)
    console.log(phonePath)
  } catch (err) {
    console.error(`render-mockup failed: ${err.message}`)
    process.exit(1)
  }
}
