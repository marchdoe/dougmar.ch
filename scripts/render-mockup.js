#!/usr/bin/env node
/**
 * Render one HTML mockup at 1440 and at 360 for an agent to look at.
 *
 * Usage: node scripts/render-mockup.js <html-path> <outdir>
 *
 * Writes `<outdir>/wide.png` (the 1440x900 first fold), `<outdir>/phone.png`
 * (the 360x640 first fold), and `wide-full.png` and `phone-full.png` (the
 * whole page at each width), and prints the four absolute paths, one per
 * line. Exits non-zero with a message on stderr when the file
 * is missing or a capture fails.
 *
 * The designer agent runs it through the CLI's Bash tool by way of a shim in
 * its working directory (see `prepareRenderTool`), so the output is paths
 * only: the agent opens the images with Read.
 */
import fs from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { isMain } from './utils/cli.js'
import { CRITIC_MOBILE_VIEWPORT } from './utils/snapshot.js'

const WIDE = { width: 1440, height: 900 }
const PHONE = { width: CRITIC_MOBILE_VIEWPORT.width, height: CRITIC_MOBILE_VIEWPORT.height }
const FONT_HOSTS = new Set(['fonts.googleapis.com', 'fonts.gstatic.com'])

/**
 * The page may load itself and Google Fonts, and nothing else. The mockup is
 * written by an agent that reads third-party text, so without this a page could
 * frame another local file (file:///proc/self/environ) into the screenshot the
 * agent then reads, or send what it saw out through an image URL.
 * @param {string} url
 * @param {string} selfUrl
 */
export function isAllowedRequest(url, selfUrl) {
  if (url === selfUrl) return true
  try {
    const u = new URL(url)
    return u.protocol === 'https:' && FONT_HOSTS.has(u.hostname)
  } catch {
    return false
  }
}

/**
 * @param {import('playwright').Browser} browser
 * @param {string} fileUrl
 * @param {{ width: number, height: number }} viewport
 * @param {string} outPath the first fold
 * @param {string} fullPath the whole page
 */
async function captureFold(browser, fileUrl, viewport, outPath, fullPath) {
  const page = await browser.newPage({ viewport })
  await page.route('**/*', (route) =>
    isAllowedRequest(route.request().url(), fileUrl) ? route.continue() : route.abort()
  )
  await page.goto(fileUrl, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  await fs.writeFile(outPath, await page.screenshot({ type: 'png', fullPage: false }))
  // The whole page too: a designer who sees only the first fold designs a
  // poster with a list under it (the 12-10 replay said as much).
  await fs.writeFile(fullPath, await page.screenshot({ type: 'png', fullPage: true }))
  await page.close()
}

/**
 * One browser, two first folds. Deliberately not `captureHtmlFileScreenshot`:
 * that is the critic's capture (filmstrips, header crop, layout facts), several
 * times the work, and the designer calls this on every look.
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

  const fileUrl = pathToFileURL(file).href
  const widePath = path.join(dir, 'wide.png')
  const phonePath = path.join(dir, 'phone.png')
  const wideFullPath = path.join(dir, 'wide-full.png')
  const phoneFullPath = path.join(dir, 'phone-full.png')
  const { chromium } = await import('playwright')
  // No environment for the browser: nothing in it is the page's business.
  const browser = await chromium.launch({ headless: true, env: {} })
  try {
    await captureFold(browser, fileUrl, WIDE, widePath, wideFullPath)
    await captureFold(browser, fileUrl, PHONE, phonePath, phoneFullPath)
    return { widePath, phonePath, wideFullPath, phoneFullPath }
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
 * `./render/` and prints the four paths renderMockup writes.
 *
 * @param {string} workdir absolute path of the call's working directory
 * @returns {Promise<{ tools: string[], allowedTools: string[], disallowedTools: string[], command: string }>}
 */
export async function prepareRenderTool(workdir) {
  const moduleUrl = new URL('./render-mockup.js', import.meta.url).href
  const shim = [
    `import { renderMockup } from ${JSON.stringify(moduleUrl)}`,
    `import { fileURLToPath } from 'node:url'`,
    `const inThisFolder = (p) => fileURLToPath(new URL(p, import.meta.url))`,
    `try {`,
    `  const r = await renderMockup(inThisFolder('./mockup.html'), inThisFolder('./render'))`,
    `  console.log([r.widePath, r.phonePath, r.wideFullPath, r.phoneFullPath].join('\\n'))`,
    `} catch (err) {`,
    `  console.error('render failed: ' + err.message)`,
    `  process.exit(1)`,
    `}`,
    ``,
  ].join('\n')
  // The agent writes one file, mockup.html, and runs one file, render.mjs. A
  // rewritten shim would be arbitrary code with the run's environment (the API
  // key in CI), so the shim is read-only on disk and denied to every file tool,
  // and writing is allowed for mockup.html alone. Path rules for writing are
  // spelled `Edit(path)` and cover the Write tool too; a `Write(path)` rule
  // matches nothing (code.claude.com/docs/en/permissions).
  const shimPath = path.join(workdir, 'render.mjs')
  await fs.writeFile(shimPath, shim)
  await fs.chmod(shimPath, 0o444)
  return {
    tools: ['Read', 'Write', 'Bash'],
    allowedTools: ['Read', 'Edit(./mockup.html)', 'Bash(node render.mjs)'],
    disallowedTools: ['Edit(./render.mjs)'],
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
    const r = await renderMockup(htmlPath, outDir)
    console.log([r.widePath, r.phonePath, r.wideFullPath, r.phoneFullPath].join('\n'))
  } catch (err) {
    console.error(`render-mockup failed: ${err.message}`)
    process.exit(1)
  }
}
