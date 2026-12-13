/**
 * The home page callout (#532).
 *
 * The site may not talk about itself: the designer's prompt says so and
 * SELF_REFERENCE in copy-tells.js fails the build over it. One element is
 * allowed to. Its line is the designer's for the night, written from the day's
 * signals and checked by page-callout.js, with Doug's hand-written line in
 * app/content/callout.ts as the fallback. The component is rendered from a
 * frozen template on every run the way BrandLockup.tsx and Material.tsx are,
 * and the engineer's whole part is placing `<SiteCallout />` on the home page.
 *
 * The callout also carries home's link into the archive. __root.tsx renders
 * that link on every other page and skips it on `/`, so home says the idea
 * once. That puts home's archive link back in a file the engineer writes,
 * which is the arrangement #155 removed after the link went missing for
 * sixteen builds. `checkCalloutPlacement` is what makes the difference: a home
 * page without the callout fails the build gate and costs a repair round, where
 * in July it shipped.
 *
 * What lives here:
 *
 *   SITE_CALLOUT_OWNER      app/components/SiteCallout.tsx
 *   SITE_CALLOUT_CONTENT    app/content/callout.ts, the one content file the
 *                           copy gate does not report on
 *   renderSiteCalloutFile   the component, with the run's date, the night's
 *                           line and the archive count written in
 *   readStampedCalloutLine  the line back out of the component, for the
 *                           copy gate
 *   checkCalloutPlacement   the build-validator rule for app/routes/index.tsx
 */

import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { assertArchiveLinkInk } from './archive-link-ink.js'
import { stripComments } from './token-gate.js'

const __dirname = dirname(fileURLToPath(import.meta.url))
const TEMPLATE_PATH = resolve(__dirname, '../templates/SiteCallout.tsx.template')

export const SITE_CALLOUT_OWNER = 'app/components/SiteCallout.tsx'
export const SITE_CALLOUT_CONTENT = 'app/content/callout.ts'
export const HOME_ROUTE = 'app/routes/index.tsx'

const DATE = /^\d{4}-\d{2}-\d{2}$/

/**
 * Render `app/components/SiteCallout.tsx` for a run.
 *
 * The date is the run's (`runDate(signals)`), not the wall clock: the fixed
 * line is picked from it when the night has none, and a rollback restores
 * yesterday's file along with yesterday's design, so the line and the design
 * never disagree.
 *
 * The archive link's ink is chosen per night against `bgAlt` by
 * `archiveLinkInks` (archive-link-ink.js) and passed in as a semantic token
 * name; `textMuted` is the default (#566).
 *
 * The line is the designer's for the night (page-callout.js), already
 * checked; null keeps Doug's fixed line from app/content/callout.ts.
 *
 * @param {{ date: string, archiveCount?: number, archiveLinkInk?: string, line?: string|null }} args
 * @returns {string} TSX source
 */
export function renderSiteCalloutFile({
  date,
  archiveCount = 0,
  archiveLinkInk = 'textMuted',
  line = null,
}) {
  if (!DATE.test(String(date))) {
    throw new Error(`SiteCallout needs a YYYY-MM-DD date, got: ${date}`)
  }
  const template = readFileSync(TEMPLATE_PATH, 'utf8')
  for (const placeholder of [
    '{{DESIGN_DATE}}',
    '{{CALLOUT_LINE}}',
    '{{ARCHIVE_COUNT}}',
    '{{ARCHIVE_LINK_INK}}',
  ]) {
    if (!template.includes(placeholder)) {
      throw new Error(`SiteCallout.tsx.template missing ${placeholder} placeholder`)
    }
  }
  const count = Number.isInteger(archiveCount) && archiveCount >= 0 ? archiveCount : 0
  return template
    .replaceAll('{{DESIGN_DATE}}', date)
    .replaceAll('{{CALLOUT_LINE}}', () => (line ? JSON.stringify(line) : 'null'))
    .replaceAll('{{ARCHIVE_COUNT}}', String(count))
    .replaceAll('{{ARCHIVE_LINK_INK}}', assertArchiveLinkInk(archiveLinkInk))
}

/**
 * The night's line as stamped into SiteCallout.tsx, or null when the file
 * shows the fixed line. The copy gate masks it out of the rendered text of
 * `/`, the way it masks the lines in app/content/callout.ts.
 *
 * @param {string|null} source contents of app/components/SiteCallout.tsx
 * @returns {string|null}
 */
export function readStampedCalloutLine(source) {
  // Stamped with double quotes; Biome may rewrite them to single quotes.
  const m = /const TODAY_LINE[^=]*=\s*(["'])((?:\\.|(?!\1).)*)\1/.exec(source ?? '')
  if (!m) return null
  const body = m[1] === "'" ? m[2].replace(/\\'/g, "'").replace(/"/g, '\\"') : m[2]
  try {
    return JSON.parse(`"${body}"`)
  } catch {
    return null
  }
}

/**
 * Whether the home route places the callout.
 *
 * Two things, both read off app/routes/index.tsx with comments stripped: the
 * import names the orchestrator's file, and the JSX renders it. The import is
 * checked because a `SiteCallout` the engineer wrote under
 * app/components/generated/ would satisfy the render test and carry copy no
 * one approved.
 *
 * The message is handed to the React Engineer's repair round verbatim, so it
 * says what to type and where.
 *
 * @param {string|null} indexSource contents of app/routes/index.tsx
 * @returns {string[]} errors, empty when the callout is placed
 */
export function checkCalloutPlacement(indexSource) {
  const source = stripComments(indexSource ?? '')
  const imported =
    /import\s*\{[^}]*\bSiteCallout\b[^}]*\}\s*from\s*['"]\.\.\/components\/SiteCallout['"]/.test(
      source
    )
  const rendered = /<SiteCallout[\s/>]/.test(source)
  if (imported && rendered) return []
  return [
    `${HOME_ROUTE}: does not render <SiteCallout />. It is the home page's only link to the ` +
      `white paper and to /archive, and ${SITE_CALLOUT_OWNER} is written by the orchestrator. ` +
      `Add \`import { SiteCallout } from '../components/SiteCallout'\` and render ` +
      `<SiteCallout /> in ${HOME_ROUTE} between the hero and the footer, never inside the hero. ` +
      'It takes no props. Do not write your own component of that name.',
  ]
}
