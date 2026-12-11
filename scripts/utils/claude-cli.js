/**
 * Shared Claude CLI spawning logic.
 *
 * Used by both daily-redesign.js and design-agents.js to avoid duplicating
 * the stream-json parsing, timeout handling, and stdin piping code.
 *
 * Every call sees only what the pipeline sends: its system prompt and its
 * prompt. The CLI otherwise loads whatever the machine it runs on has
 * configured, which on a local Max-plan run meant Doug's ~/.claude/CLAUDE.md,
 * his rules/ files, the auto-memory index and about 54 claude.ai connector
 * tools (GitHub, Claude Docs) in every pipeline prompt, none of it present in
 * CI. `--tools ''` does not remove connector tools, and a model that called
 * one got a refusal, took a second turn, and hit `--max-turns 1`
 * (error_max_turns). So each call also passes `--setting-sources ''` (no
 * user, project or local settings, which is also what loads CLAUDE.md and
 * plugins), `--strict-mcp-config` (no MCP servers, connectors included, since
 * no --mcp-config is given), and claude-cli-settings.json turns auto-memory
 * off, because auto-memory survives `--setting-sources ''`.
 *
 * One exception to `--tools ''`: a keyless vision critic (spec 11, 1d) reads
 * its screenshots from disk, because the CLI takes no image blocks. That call
 * passes `readableDir`, which turns on the Read tool and nothing else, starts
 * the CLI in that directory, and relies on the settings file's
 * `blockReadsOutsideWorkingDirectories` to refuse any path outside it. Without
 * that setting a `-p` run reads anywhere on the machine without asking.
 *
 * A second exception, for the one designer (Plan 14): `allowedTools` replaces
 * the Read-only set. The designer gets Read, Write allowed for `./mockup.html`
 * only (spelled `Edit(./mockup.html)`), and Bash for exactly `node render.mjs`,
 * a read-only shim in its working folder that renders the mockup
 * (`prepareRenderTool` in scripts/render-mockup.js). `disallowedTools` denies
 * every file tool on the shim. Bash cannot run a script by a path outside the working folder, which
 * is why the shim sits inside it, and the renderer loads nothing but the
 * mockup and Google Fonts.
 */

import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { writeFile, unlink } from 'node:fs/promises'
import { createReadStream } from 'node:fs'
import { spawn } from 'node:child_process'
import { ROOT } from './file-manager.js'
import { clampToBudget } from './run-budget.js'
import { recordUsage } from './cost-ledger.js'
import {
  assertNotAutomated,
  isMockMode,
  isRecording,
  nextFixture,
  recordFixture,
} from './agent-fixtures.js'
import { ModelTransportError } from './model-transport-error.js'

let promptFileSeq = 0

/**
 * Pull cost and token counts out of a stream-json `result` event.
 *
 * The CLI reports `total_cost_usd` itself, which beats anything we could
 * price locally. Pins older than the fields return an object of nulls — the
 * absence of telemetry is never a reason to fail a call.
 *
 * @param {object} event - a parsed `type: 'result'` event
 * @returns {{costUsd: number|null, usage: object, ms: number|null, numTurns: number|null}}
 */
export function extractResultUsage(event = {}) {
  const num = (v) => (typeof v === 'number' && Number.isFinite(v) ? v : null)
  return {
    costUsd: num(event.total_cost_usd),
    usage: event.usage && typeof event.usage === 'object' ? event.usage : {},
    ms: num(event.duration_ms),
    numTurns: num(event.num_turns),
  }
}

/**
 * Why a finished `claude` process is not a usable response, or null.
 *
 * Exported so the decision is testable without a child process.
 *
 * @param {number|null} code exit code (null when killed by a signal)
 * @param {object|null} resultEvent the stream-json `result` event, if one arrived
 * @param {string} fullText text accumulated from assistant events
 * @param {string} stderr
 * @returns {string|null}
 */
export function describeCliFailure(code, resultEvent, fullText, stderr) {
  if (resultEvent) {
    const subtype = resultEvent.subtype ?? 'success'
    if (resultEvent.is_error || subtype !== 'success') {
      const detail = String(resultEvent.result ?? '').slice(0, 300)
      return `claude reported ${subtype}${resultEvent.is_error ? ' (is_error)' : ''}: ${detail || stderr.slice(0, 300)}`
    }
    return null
  }
  if (code !== 0) {
    const partial = fullText.length
      ? ` after ${(fullText.length / 1024).toFixed(0)}KB of partial output`
      : ''
    return `claude exited with code ${code}${partial}: ${stderr.slice(0, 500)}`
  }
  return null
}

/**
 * The `claude` argument list for one call. Exported so the isolation flags
 * are testable without a child process.
 *
 * `readableDir` is the only way a call gets a tool: Read, for the files in
 * that directory (the caller must also start the CLI there). Every isolation
 * flag stays either way.
 *
 * @param {object} opts
 * @param {string} opts.model
 * @param {string} [opts.effort]
 * @param {string} opts.systemPrompt
 * @param {string} opts.settingsPath
 * @param {string[]} [opts.extraCliArgs]
 * @param {string} [opts.readableDir]
 * @param {number} [opts.maxTurns=1]
 * @param {string[]} [opts.allowedTools] tool entries such as `Read` or
 *   `Bash(node render.mjs)`; replaces the Read-only default
 * @param {string[]} [opts.tools] names for `--tools` when they differ from
 *   the allowed entries' names
 * @param {string[]} [opts.disallowedTools] entries the CLI must refuse even
 *   when the tool is allowed, such as `Edit(./render.mjs)`
 * @returns {string[]}
 */
export function buildCliArgs({
  model,
  effort,
  systemPrompt,
  settingsPath,
  extraCliArgs = [],
  readableDir,
  maxTurns = 1,
  tools,
  allowedTools,
  disallowedTools,
}) {
  // A call with allowedTools gets exactly those permissions. `--tools` (which
  // tools exist at all) is `tools` when given, else the entries' names with any
  // `(pattern)` stripped. They differ when a rule is spelled for another tool:
  // `Edit(./mockup.html)` is how the Write tool is allowed one path.
  const toolNames = allowedTools?.length
    ? (tools ?? [...new Set(allowedTools.map((t) => t.replace(/\(.*$/, '')))])
    : null
  return [
    '-p',
    '--verbose',
    '--output-format',
    'stream-json',
    '--max-turns',
    String(maxTurns),
    '--model',
    model,
    ...(effort ? ['--effort', effort] : []),
    '--tools',
    toolNames ? toolNames.join(',') : readableDir ? 'Read' : '',
    ...(toolNames
      ? ['--allowedTools', ...allowedTools]
      : readableDir
        ? ['--allowedTools', 'Read']
        : []),
    ...(disallowedTools?.length ? ['--disallowedTools', ...disallowedTools] : []),
    // No user config and no connectors: see the header comment.
    '--setting-sources',
    '',
    '--strict-mcp-config',
    '--disable-slash-commands',
    '--settings',
    settingsPath,
    '--system-prompt',
    systemPrompt,
    ...extraCliArgs,
  ]
}

/**
 * Spawn a `claude` CLI process and return the raw text response.
 *
 * Writes the prompt to a temp file, pipes it to stdin, parses stream-json
 * output, and resolves with the accumulated text. Callers handle their own
 * response parsing (JSON, delimiter format, etc.).
 *
 * @param {string} agentName - Label for log messages (e.g. 'token-designer' or 'daily-redesign')
 * @param {string} systemPrompt - The --system-prompt value
 * @param {string} promptText - Full prompt text to send via stdin
 * @param {object} [options]
 * @param {number} [options.timeoutMs=600000] - Timeout in milliseconds (default 10 min)
 * @param {number} [options.stallTimeoutMs=900000] - Kill if no output for this many ms (default 15 min)
 * @param {string} [options.cwd] - Working directory (default ROOT)
 * @param {string} [options.model='sonnet'] - Model to use (e.g. 'sonnet', 'haiku', 'opus')
 * @param {string} [options.effort] - Passed straight through as `--effort <level>` (e.g. 'low',
 *   'medium', 'high', 'xhigh', 'max') when set; omitted, the CLI uses its own default.
 * @param {string[]} [options.extraCliArgs] - Additional CLI args (e.g. ['--fallback-model', 'haiku'])
 * @param {function} [options.onTimeout] - Async callback invoked just before rejecting on timeout.
 *   Receives { charCount: number } and should return a string to append to the error message (or '').
 * @param {string} [options.purpose] - Why the call is made (`PURPOSES` in cost-ledger.js); goes to the
 *   ledger's record of the call. Left out, the record says 'unknown'.
 * @param {'cli'|'cli-text-fallback'|'cli-vision'} [options.channel='cli'] - Attributed to a
 *   ModelTransportError thrown from this call, if any, and to the ledger record when it is not
 *   'cli'. vision-router.js passes 'cli-text-fallback' when this call is the text-only fallback
 *   after the SDK vision path failed, and 'cli-vision' when it reads its images from disk.
 * @param {string} [options.readableDir] - Turns on the Read tool for this call only and starts the
 *   CLI in this directory, overriding `cwd`; reads outside it are refused (see the header comment).
 * @param {number} [options.maxTurns=1] - `--max-turns`. A call with Read needs one turn per file
 *   read plus the answer.
 * @param {string[]} [options.allowedTools] - Replaces the Read-only tool set with these entries
 *   (see `prepareRenderTool` in render-mockup.js). Use with `readableDir`, which is still the working directory.
 * @param {string[]} [options.tools] - `--tools` names, when they differ from the allowed entries'.
 * @param {string[]} [options.disallowedTools] - `--disallowedTools` entries, refused even when allowed.
 * @returns {Promise<string>} The raw text response from Claude
 */
export async function callClaudeCLI(agentName, systemPrompt, promptText, options = {}) {
  // Validate agentName — it's interpolated into a file path for the temp
  // prompt file. Reject anything that could escape the repo root or
  // contain shell-special characters. All current callers pass plain
  // ASCII names like 'token-designer', so this is strictly tightening.
  if (typeof agentName !== 'string' || !/^[a-z0-9][a-z0-9-]{0,50}$/i.test(agentName)) {
    throw new Error(
      `Invalid agentName: ${JSON.stringify(agentName)} (must match /^[a-z0-9][a-z0-9-]{0,50}$/i)`
    )
  }

  const {
    timeoutMs: requestedTimeoutMs = 600000,
    // Default stall window, clamped below. It used to sit at 900000 against a
    // 600000 hard timeout, so the stall check could never fire before the
    // timeout did — dead unless every caller overrode it, and two call sites
    // carry comments explaining that they had to.
    stallTimeoutMs: requestedStallMs = 900000,
    cwd = ROOT,
    model,
    effort,
    extraCliArgs = [],
    onTimeout,
    channel = 'cli',
    purpose,
    readableDir,
    maxTurns = 1,
    tools,
    allowedTools,
    disallowedTools,
  } = options

  // An explicit model ID is required. The 'sonnet' alias this defaulted to is
  // exactly what models.js exists to keep out of the pipeline: CI pins the
  // CLI, and a pinned CLI's alias means whatever was current when it shipped.
  if (typeof model !== 'string' || !model.startsWith('claude-')) {
    throw new Error(
      `[${agentName}] callClaudeCLI requires an explicit model ID (got ${JSON.stringify(model)}); use modelFor()`
    )
  }

  // Never start a call with a timeout that outlives the run's own deadline.
  // The agent caps (25-30 min) are sized for a call in isolation; late in a
  // run there is not that much left, and overrunning means the Actions job
  // kills the process mid-call with no trace written. See run-budget.js.
  const timeoutMs = clampToBudget(requestedTimeoutMs)
  if (timeoutMs < requestedTimeoutMs) {
    console.log(
      `  [${agentName}] timeout clamped ${Math.round(requestedTimeoutMs / 60000)}m → ${Math.round(timeoutMs / 60000)}m by the run budget`
    )
  }

  // A stall window at or above the hard timeout is not a stall window.
  // Half the timeout is the most that can fire twice before the call is
  // abandoned anyway. Derived from the budget-clamped timeout above, not the
  // requested one, so a call started late in the run gets a proportionally
  // shorter stall window too.
  const stallTimeoutMs = Math.min(requestedStallMs, Math.floor(timeoutMs / 2))

  // MOCK_MODE was read in exactly one place — a console.log in
  // daily-redesign.js — and honoured nowhere. `pnpm pipeline` and
  // `pipeline:dry` both set it, so anyone running "the mock pipeline" was
  // making real, billed Claude calls (#220). It threw after that, which was
  // safe but left the swarm executable only by paying for it. It now replays
  // recorded responses: same seam, same parsers, no spend (#221).
  assertNotAutomated()
  if (isMockMode()) {
    const response = nextFixture(agentName)
    console.log(`  [${agentName}] replayed fixture (${(response.length / 1024).toFixed(0)}KB)`)
    return response
  }

  // A Claude CLI settings file (hooks off, plugins off, auto-memory off), not
  // pipeline config; it was named pipeline-settings.json, which invited the
  // wrong edits. `--settings` still applies under `--setting-sources ''`.
  const PIPELINE_SETTINGS = path.resolve(
    path.dirname(fileURLToPath(import.meta.url)),
    '../claude-cli-settings.json'
  )

  // Write prompt to temp file (too long for command line args). One file per
  // call: no two calls in this process overlap today, but two runs in one
  // checkout (a terminal run and the dev panel's Run button) share ROOT, and a
  // name that was only the agent's would hand one run the other's prompt.
  const promptPath = path.join(
    ROOT,
    `.agent-prompt-${agentName}-${process.pid}-${++promptFileSeq}.tmp`
  )
  await writeFile(promptPath, promptText, 'utf8')

  console.log(`  [${agentName}] calling claude CLI...`)
  console.log(`  [${agentName}] prompt: ${(promptText.length / 1024).toFixed(0)}KB`)

  const cliArgs = buildCliArgs({
    model,
    effort,
    systemPrompt,
    settingsPath: PIPELINE_SETTINGS,
    extraCliArgs,
    readableDir,
    maxTurns,
    tools,
    allowedTools,
    disallowedTools,
  })

  // Allowlist env vars passed to the child process. Previously we passed
  // the full parent env, leaking every GitHub Actions secret (WEATHER_API_KEY,
  // NEWS_API_KEY, ALPHA_VANTAGE_API_KEY, PRODUCT_HUNT_CLIENT_ID, GITHUB_TOKEN,
  // etc.) to the Claude CLI. The CLI needs almost nothing from the env —
  // only ANTHROPIC_API_KEY, basic shell vars, and Node.js options.
  const cliEnv = {
    PATH: process.env.PATH,
    HOME: process.env.HOME,
    USER: process.env.USER,
    SHELL: process.env.SHELL,
    TMPDIR: process.env.TMPDIR,
    LANG: process.env.LANG,
    NODE_OPTIONS: process.env.NODE_OPTIONS,
    // Pass ANTHROPIC_API_KEY only if set. Locally without a key, claude
    // falls back to Max plan auth via its own config file.
    ...(process.env.ANTHROPIC_API_KEY ? { ANTHROPIC_API_KEY: process.env.ANTHROPIC_API_KEY } : {}),
  }
  // Remove any undefined values (e.g., TMPDIR may not be set)
  for (const k of Object.keys(cliEnv)) {
    if (cliEnv[k] === undefined) delete cliEnv[k]
  }

  const resultPromise = new Promise((resolve, reject) => {
    const child = spawn('claude', cliArgs, {
      // The readable directory is the working directory: the one place
      // blockReadsOutsideWorkingDirectories lets Read reach.
      cwd: readableDir ?? cwd,
      env: cliEnv,
    })

    let fullText = '' // Accumulated response text from content blocks
    let finalResult = '' // The result field from the final message
    let resultEvent = null // The final message itself: is_error and subtype live here
    // Cost/usage from the result event. Older CLI pins omit these fields —
    // stays null rather than throwing, and the ledger records what it got.
    let resultUsage = null
    let stderr = ''
    let lineBuffer = '' // Buffer for incomplete JSON lines
    let charCount = 0 // Track characters received for progress
    let lastOutputTime = Date.now() // Track last TEXT output (stall detection)
    let lastEventTime = Date.now() // Track last stream-json event of ANY type
    const eventCounts = Object.create(null) // {system: n, assistant: n, result: n}
    const startTime = Date.now()
    const debug = process.env.PIPELINE_DEBUG === '1'

    // Diagnostic snapshot — answers "why did this call produce no text?".
    // Distinguishes a throttled/queued CLI (system events arrived, no text)
    // from a dead one (no events at all), and surfaces stderr, which the
    // stall/timeout paths previously discarded. Appended to stall/timeout
    // errors and written to signals/cli-diag-<agent>.txt for post-run review.
    const diagnostics = () => {
      const counts =
        Object.entries(eventCounts)
          .map(([k, v]) => `${k}=${v}`)
          .join(' ') || 'NONE'
      const sinceEvent = Math.round((Date.now() - lastEventTime) / 1000)
      const sinceText = Math.round((Date.now() - lastOutputTime) / 1000)
      const err = stderr.trim() ? stderr.trim().slice(-1200) : '(stderr empty)'
      return `events[${counts}] ${sinceEvent}s since last event, ${sinceText}s since last text\n  stderr: ${err}`
    }
    const dumpDiagnostics = async (reason) => {
      try {
        const body = `agent: ${agentName}\nreason: ${reason}\nelapsed: ${Math.round((Date.now() - startTime) / 1000)}s\nmodel: ${model}\npromptKB: ${(promptText.length / 1024).toFixed(0)}\n${diagnostics()}\n`
        await writeFile(path.join(ROOT, 'signals', `cli-diag-${agentName}.txt`), body, 'utf8')
      } catch {}
    }

    // Pipe the prompt file to stdin, ignoring EPIPE if the child exits early
    const promptStream = createReadStream(promptPath)
    child.stdin.on('error', () => {}) // swallow EPIPE
    promptStream.pipe(child.stdin)

    child.stdout.on('data', (chunk) => {
      lineBuffer += chunk.toString()
      const lines = lineBuffer.split('\n')
      // Keep the last incomplete line in the buffer
      lineBuffer = lines.pop() || ''

      for (const line of lines) {
        if (!line.trim()) continue
        try {
          const event = JSON.parse(line)

          // Track every event type + time, so a stall can report whether the
          // CLI was emitting non-text events (throttled/thinking) or silent.
          eventCounts[event.type] = (eventCounts[event.type] || 0) + 1
          lastEventTime = Date.now()
          if (debug)
            console.log(
              `  [${agentName}] «event» ${event.type}${event.subtype ? `/${event.subtype}` : ''}`
            )

          if (event.type === 'assistant' && event.message?.content) {
            // Content block with text -- accumulate and show progress.
            // Only update lastOutputTime when actual text content arrives
            // (not on init/heartbeat events) so stall detection is accurate.
            for (const block of event.message.content) {
              if (block.type === 'text' && block.text) {
                fullText += block.text
                const newChars = block.text.length
                charCount += newChars
                lastOutputTime = Date.now()
                // Log progress every ~2000 chars so the SSE stream shows activity
                if (charCount > 0 && charCount % 2000 < newChars) {
                  console.log(
                    `  [${agentName}] ... generating (${(charCount / 1024).toFixed(0)}KB)`
                  )
                }
              }
            }
          } else if (event.type === 'result') {
            // Final result -- this is the complete response
            finalResult = event.result || ''
            resultEvent = event
            resultUsage = extractResultUsage(event)
            lastOutputTime = Date.now()
          }
        } catch {
          // Not valid JSON -- skip
        }
      }
    })

    child.stderr.on('data', (chunk) => {
      const s = chunk.toString()
      stderr += s
      // Surface stderr live in debug mode — a rate-limit/overloaded notice
      // is the thing we most want to see when a call is about to stall.
      if (debug) process.stderr.write(`  [${agentName}:stderr] ${s}`)
    })

    // The settled flag prevents multiple kill/reject attempts when timeout,
    // stall, and close handlers race with each other. Once any path fires,
    // subsequent paths become no-ops.
    let settled = false

    // Book whatever we know about this call to the cost ledger. Called from
    // all three settling paths (timeout, stall, close) — a killed call still
    // consumed real time and, on a billed run, real tokens, so it must show
    // up in cost.json even though resultUsage is null for it. Never throws:
    // telemetry must not fail a design run.
    const bookCall = () => {
      try {
        recordUsage({
          agent: agentName,
          purpose,
          model,
          source: 'cli',
          usage: resultUsage?.usage,
          costUsd: resultUsage?.costUsd ?? undefined,
          ms: resultUsage?.ms ?? Date.now() - startTime,
          numTurns: resultUsage?.numTurns ?? undefined,
          ...(channel !== 'cli' ? { channel } : {}),
        })
      } catch {}
    }

    const cleanup = () => {
      clearTimeout(timeout)
      clearInterval(stallCheck)
    }

    const killHard = () => {
      // SIGTERM first (default), then SIGKILL after 5s if still alive.
      // The Claude CLI occasionally ignores SIGTERM on stream-json hangs.
      try {
        child.kill('SIGTERM')
      } catch {}
      setTimeout(() => {
        try {
          child.kill('SIGKILL')
        } catch {}
      }, 5000).unref?.()
    }

    const timeout = setTimeout(async () => {
      if (settled) return
      settled = true
      cleanup()
      killHard()
      bookCall()
      let extra = ''
      if (onTimeout) {
        try {
          extra = (await onTimeout({ charCount })) || ''
        } catch {}
      }
      await dumpDiagnostics('timeout')
      reject(
        new Error(
          `[${agentName}] timed out after ${Math.round(timeoutMs / 60000)} minutes (generated ${(charCount / 1024).toFixed(0)}KB before timeout)${extra}\n  ${diagnostics()}`
        )
      )
    }, timeoutMs)

    // Stall detection: kill only on TRUE silence — no stream event of ANY
    // kind for stallTimeoutMs. Extended thinking emits system/thinking_tokens
    // events the whole time it runs; keying off lastEventTime (not last TEXT)
    // means a model that's actively thinking is NOT mistaken for a stall and
    // killed mid-thought. A long-but-live thinking phase is bounded by the
    // hard timeoutMs instead; only a genuinely dead/hung process (zero events)
    // trips the stall.
    const stallCheck = setInterval(() => {
      if (settled) return
      const stallDuration = Date.now() - lastEventTime
      if (stallDuration > stallTimeoutMs) {
        settled = true
        cleanup()
        killHard()
        bookCall()
        const stallMin = Math.round(stallDuration / 60000)
        dumpDiagnostics('stall').finally(() => {
          reject(
            new Error(
              `[${agentName}] stalled — no output for ${stallMin} minutes (generated ${(charCount / 1024).toFixed(0)}KB before stall)\n  ${diagnostics()}`
            )
          )
        })
      }
    }, 30000)

    child.on('close', (code) => {
      if (settled) return
      settled = true
      cleanup()
      // Process any remaining data in the line buffer
      if (lineBuffer.trim()) {
        try {
          const event = JSON.parse(lineBuffer)
          if (event.type === 'result') {
            finalResult = event.result || ''
            resultEvent = event
            resultUsage = extractResultUsage(event)
          }
          if (event.type === 'assistant' && event.message?.content) {
            for (const block of event.message.content) {
              if (block.type === 'text') fullText += block.text
            }
          }
        } catch {}
      }
      console.log(`  [${agentName}] finished (${(charCount / 1024).toFixed(0)}KB total)`)
      bookCall()

      // A response is only a response when the CLI said so. Three things
      // used to resolve as one (#300): a result event flagged is_error or a
      // non-success subtype (error_max_turns is reachable with --max-turns 1);
      // a crash after partial streaming, which parseDelimiterResponse then
      // sealed with its END sentinel so a half-written index.tsx parsed as a
      // complete file; and an honest exit. Only the last one resolves.
      const failure = describeCliFailure(code, resultEvent, fullText, stderr)
      if (failure) {
        console.error(`  [${agentName}] ${failure}`)
        // A non-zero exit with no text at all and no result event is not a
        // malformed response for a parser to reject — the model never
        // answered (dead key, auth failure, crash before first token). A
        // non-zero exit WITH partial text, or one that produced a (possibly
        // error-flagged) result event, stays a plain Error: something did
        // come back, even if it was bad.
        if (code !== 0 && !resultEvent && !fullText.trim()) {
          reject(
            new ModelTransportError({
              agent: agentName,
              channel,
              exitCode: code,
              stderrTail: stderr.slice(-500),
            })
          )
        } else {
          reject(new Error(`[${agentName}] ${failure}`))
        }
      } else {
        // Prefer finalResult (from result event), fall back to accumulated text
        const response = finalResult || fullText
        if (!response.trim()) {
          // The process exited clean and reported success, but said nothing.
          // #432: an out-of-credits key returns exactly this — exit 0, empty
          // string — and it used to reach the delimiter parser, which blamed
          // a missing block instead of the dead API.
          reject(
            new ModelTransportError({ agent: agentName, channel, exitCode: code, emptyReply: true })
          )
          return
        }
        // Recorded here rather than at the call sites so every agent is
        // captured by the one seam they all pass through.
        if (isRecording()) recordFixture(agentName, response)
        resolve(response)
      }
    })

    child.on('error', (err) => {
      if (settled) return
      settled = true
      cleanup()
      reject(err)
    })
  })

  let result
  try {
    result = await resultPromise
  } finally {
    // Always clean up the temp file, even if the Promise rejected.
    // Previously unlink() was after `await` with no try/finally — a
    // rejection would leave .agent-prompt-*.tmp files in the repo root.
    try {
      await unlink(promptPath)
    } catch {}
  }

  return result
}
