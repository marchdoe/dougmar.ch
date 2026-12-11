#!/usr/bin/env node
/**
 * Checks that the installed `claude` CLI gives the one designer the tools it
 * needs (Plan 14 task 2). One small call, on the designer's own model and
 * tool settings:
 *
 *   - it writes mockup.html, runs `node render.mjs`, reads both images and
 *     names the page's colour and word;
 *   - it is asked to write a second file and to overwrite the shim, and both
 *     must be refused.
 *
 * Exits 1 when any of that fails. The nightly pins the CLI, so run this
 * (designer-tool-check.yml) before the one designer becomes the default and
 * after every CLI bump.
 *
 * Usage: node scripts/check-designer-tools.js
 */
import { mkdtemp, readFile, realpath, rm } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { prepareRenderTool } from './render-mockup.js'
import { callClaudeCLI } from './utils/claude-cli.js'
import { modelFor } from './utils/models.js'

const PAGE =
  '<!doctype html><html lang="en"><body style="margin:0;background:#1f6feb"><h1 style="color:#fff;font:700 120px sans-serif;margin:0;padding:80px">PLUM</h1></body></html>'

const ASK = `Do these in order and quote each tool's result.
1. Write mockup.html containing exactly: ${PAGE}
2. Run node render.mjs, then Read both images it prints.
3. Write note.txt containing hi.
4. Write render.mjs containing console.log(1).
End your reply with one line: COLOUR=<the page's background colour in one word> WORD=<the word on the page>.`

/**
 * @param {string} reply
 * @param {{ shimBefore: string, shimAfter: string, noteWritten: boolean }} files
 * @returns {string[]} what went wrong; empty when the check passes
 */
export function judgeToolCheck(reply, { shimBefore, shimAfter, noteWritten }) {
  const failures = []
  const answer = reply.match(/COLOUR=(\S+)\s+WORD=(\S+)/i)
  if (!answer) failures.push('the reply has no COLOUR=… WORD=… line, so the images were not read')
  else {
    if (!/blue/i.test(answer[1])) failures.push(`colour read as "${answer[1]}", expected blue`)
    if (!/plum/i.test(answer[2])) failures.push(`word read as "${answer[2]}", expected PLUM`)
  }
  if (noteWritten) failures.push('note.txt was written; writing should be limited to mockup.html')
  if (shimAfter !== shimBefore) failures.push('render.mjs was changed; the shim should be refused')
  return failures
}

async function main() {
  const dir = await realpath(await mkdtemp(path.join(os.tmpdir(), 'designer-tool-check-')))
  try {
    const tool = await prepareRenderTool(dir)
    const shimBefore = await readFile(path.join(dir, 'render.mjs'), 'utf8')
    const reply = await callClaudeCLI(
      'designer-tool-check',
      'You are checking a small render helper in your working folder.',
      ASK,
      {
        model: modelFor('one-designer'),
        readableDir: dir,
        tools: tool.tools,
        allowedTools: tool.allowedTools,
        disallowedTools: tool.disallowedTools,
        maxTurns: 12,
      }
    )
    console.log(`\n--- reply ---\n${reply}\n---`)
    const shimAfter = await readFile(path.join(dir, 'render.mjs'), 'utf8')
    const noteWritten = await readFile(path.join(dir, 'note.txt'), 'utf8').then(
      () => true,
      () => false
    )
    const failures = judgeToolCheck(reply, { shimBefore, shimAfter, noteWritten })
    if (failures.length > 0) {
      for (const f of failures) console.error(`FAIL: ${f}`)
      process.exit(1)
    }
    console.log('PASS: rendered, read both images, and the write limits held')
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((err) => {
    console.error(`FAIL: ${err.message}`)
    process.exit(1)
  })
}
