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
 * The designer agent runs it through the CLI's Bash tool by way of a shim in
 * its working directory (see `prepareRenderTool`), so the output is paths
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

/**
 * Set up the render tool inside a call's working directory (the `readableDir`
 * of a `callClaudeCLI` call). The CLI's `blockReadsOutsideWorkingDirectories`
 * refuses a Bash command whose path is outside that directory, so the agent
 * cannot run this repo's script by path. Instead a shim, `render.mjs`, sits in
 * the directory and imports `renderMockup` by absolute path (Node's own file
 * reads are not subject to the block). It renders `./mockup.html` into
 * `./render/` and prints `wide.png` and `phone.png`.
 *
 * @param {string} workdir absolute path of the call's working directory
 * @returns {Promise<{ allowedTools: string[], disallowedTools: string[], command: string }>}
 */
export async function prepareRenderTool(workdir) {
  const moduleUrl = new URL('./render-mockup.js', import.meta.url).href
  const shim = [
    `import { renderMockup } from ${JSON.stringify(moduleUrl)}`,
    `import { fileURLToPath } from 'node:url'`,
    `const here = (p) => fileURLToPath(new URL(p, import.meta.url))`,
    `try {`,
    `  const r = await renderMockup(here('./mockup.html'), here('./render'))`,
    `  console.log(r.widePath + '\\n' + r.phonePath)`,
    `} catch (err) {`,
    `  console.error('render failed: ' + err.message)`,
    `  process.exit(1)`,
    `}`,
    ``,
  ].join('\n')
  // The agent may Write in this directory and may run this one file, so the
  // file must not be writable by it: a rewritten shim would be arbitrary code
  // with the run's environment (the API key in CI). Read-only on disk, and
  // Write/Edit on it refused by the CLI.
  const shimPath = path.join(workdir, 'render.mjs')
  await fs.writeFile(shimPath, shim)
  await fs.chmod(shimPath, 0o444)
  return {
    allowedTools: ['Read', 'Write', 'Bash(node render.mjs)'],
    disallowedTools: [
      'Write(render.mjs)',
      'Edit(render.mjs)',
      'Write(./render.mjs)',
      'Edit(./render.mjs)',
    ],
    command: 'node render.mjs',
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
