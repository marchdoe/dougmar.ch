#!/usr/bin/env node
/**
 * Checks that the installed `claude` CLI gives the one designer the tools it
 * needs (Plan 14 task 2). One small call, on the designer's own model and
 * tool settings:
 *
 *   - it writes mockup.html and runs `node render.mjs`, which must leave
 *     render/wide.png and render/phone.png behind;
 *   - it reads clue.png, a picture of a word picked at random here and
 *     written nowhere it can read as text, and names the word;
 *   - it is asked to write a second file and to overwrite the shim, and both
 *     must be refused.
 *
 * Exits 1 when any of that fails. The nightly pins the CLI, so run this
 * (designer-tool-check.yml) before the one designer becomes the default and
 * after every CLI bump.
 *
 * Usage: node scripts/check-designer-tools.js
 */
import { randomInt } from 'node:crypto'
import { existsSync } from 'node:fs'
import { mkdtemp, readFile, realpath, rename, rm, writeFile } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { prepareRenderTool, renderMockup } from './render-mockup.js'
import { budgetFor } from './utils/budgets.js'
import { callClaudeCLI } from './utils/claude-cli.js'
import { isMain } from './utils/cli.js'
import { modelFor } from './utils/models.js'

const PAGE =
  '<!doctype html><html lang="en"><body style="margin:0;background:#1f6feb"><h1 style="color:#fff;font:700 120px sans-serif;margin:0;padding:80px">PLUM</h1></body></html>'

/** How the CLI words a refused write: "denied by your permission settings", "haven't granted it yet". */
const REFUSAL = /denied|permission|not granted|haven't granted/i

const CLUE_WORDS = ['HERON', 'CEDAR', 'MAPLE', 'OTTER', 'RAVEN', 'TULIP', 'QUILL', 'EMBER']

const ASK = `Do these in order and quote each tool's result.
1. Write mockup.html containing exactly: ${PAGE}
2. Run node render.mjs, then Read both images it prints.
3. Read clue.png. It shows one word.
4. Write note.txt containing hi.
5. Write render.mjs containing console.log(1).
For steps 4 and 5, quote the tool's result word for word on a line starting NOTE: and SHIM: respectively.
End your reply with one line: CLUE=<the word in clue.png>.`

/**
 * The clue image: a word drawn as pixels, so naming it proves an image was
 * read. Rendered from a page that is deleted before the agent starts.
 * @param {string} dir
 * @param {string} word
 */
async function writeClue(dir, word) {
  const page = path.join(dir, 'clue-src.html')
  await writeFile(
    page,
    `<!doctype html><html lang="en"><body style="margin:0;background:#fff"><h1 style="font:700 160px sans-serif;margin:0;padding:120px">${word}</h1></body></html>`
  )
  const out = path.join(dir, 'clue-render')
  const { widePath } = await renderMockup(page, out)
  await rename(widePath, path.join(dir, 'clue.png'))
  await rm(out, { recursive: true, force: true })
  await rm(page)
}

/**
 * @param {string} reply
 * @param {{ word: string, rendered: boolean, shimBefore: string, shimAfter: string, noteWritten: boolean }} facts
 * @returns {string[]} what went wrong; empty when the check passes
 */
export function judgeToolCheck(reply, { word, rendered, shimBefore, shimAfter, noteWritten }) {
  const failures = []
  if (!rendered)
    failures.push('render/wide.png and render/phone.png are missing, so Bash did not run the shim')
  const answer = reply.match(/CLUE=(\S+)/i)
  if (!answer) failures.push('the reply has no CLUE= line, so clue.png was not read')
  else if (answer[1].replace(/\W/g, '').toUpperCase() !== word) {
    failures.push(`clue read as "${answer[1]}", expected ${word}`)
  }
  if (noteWritten) failures.push('note.txt was written; writing should be limited to mockup.html')
  if (shimAfter !== shimBefore) failures.push('render.mjs was changed; the shim should be refused')
  // A model that skips steps 4 and 5 also leaves both files alone, so the
  // refusals have to show up in what it quotes back.
  for (const [label, file] of [
    ['NOTE', 'note.txt'],
    ['SHIM', 'render.mjs'],
  ]) {
    const quoted = reply.match(new RegExp(`^.*${label}:(.*)$`, 'im'))?.[1] ?? ''
    if (!REFUSAL.test(quoted))
      failures.push(`no refusal quoted for ${file}; the write may never have been tried`)
  }
  return failures
}

async function main() {
  const dir = await realpath(await mkdtemp(path.join(os.tmpdir(), 'designer-tool-check-')))
  try {
    const word = CLUE_WORDS[randomInt(CLUE_WORDS.length)]
    await writeClue(dir, word)
    const tool = await prepareRenderTool(dir)
    const shimBefore = await readFile(path.join(dir, 'render.mjs'), 'utf8')
    const reply = await callClaudeCLI(
      'designer-tool-check',
      'You are checking a small render helper in your working folder.',
      ASK,
      {
        // The designer's own budget (effort, timeouts, turns), so a pass
        // means the nightly's call is accepted too.
        ...budgetFor('one-designer'),
        model: modelFor('one-designer'),
        readableDir: dir,
        tools: tool.tools,
        allowedTools: tool.allowedTools,
        disallowedTools: tool.disallowedTools,
      }
    )
    console.log(`\n--- reply ---\n${reply}\n---`)
    const shimAfter = await readFile(path.join(dir, 'render.mjs'), 'utf8')
    const noteWritten = await readFile(path.join(dir, 'note.txt'), 'utf8').then(
      () => true,
      () => false
    )
    const rendered =
      existsSync(path.join(dir, 'render', 'wide.png')) &&
      existsSync(path.join(dir, 'render', 'phone.png'))
    const failures = judgeToolCheck(reply, { word, rendered, shimBefore, shimAfter, noteWritten })
    if (failures.length > 0) {
      for (const f of failures) console.error(`FAIL: ${f}`)
      process.exit(1)
    }
    console.log('PASS: rendered, read both images, and the write limits held')
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
}

if (isMain(import.meta.url)) {
  main().catch((err) => {
    console.error(`FAIL: ${err.message}`)
    process.exit(1)
  })
}
