/**
 * The home page callout: the one place the site says what it is doing.
 *
 * Each night the designer writes the line from the day's signals, and it is
 * stamped into app/components/SiteCallout.tsx. The lines here are Doug's
 * fallback, written by hand, the way the sentence at the top of /archive is.
 * `app/content/` is refused at the write layer, so no nightly run can edit
 * them. app/components/SiteCallout.tsx
 * renders them and the orchestrator owns that file. See #532.
 */

export type SiteCalloutCopy = {
  /** The accessible name of the callout. Never rendered as text. */
  label: string
  /**
   * The fallback when the night's designer wrote no callout line or its line
   * failed the check (scripts/utils/page-callout.js). One is shown per day if
   * there are several; the rotation follows the length.
   */
  lines: string[]
  whitePaper: { href: string; label: string }
  archive: { href: string; label: string }
}

export const siteCallout: SiteCalloutCopy = {
  label: 'How this site is made',
  lines: [
    'A designer and an engineer, both agents, rebuilt this site before I woke up. They do it every morning, with the same words and a new form. The white paper has the details.',
  ],
  whitePaper: { href: '/work/dougmar-ch', label: 'Read the white paper' },
  archive: { href: '/archive', label: 'Archive' },
}

/**
 * The line for a design date.
 *
 * Counts whole days since the epoch and takes the remainder, so the same date
 * always yields the same line, the next day always yields the next one, and an
 * archived page reads the way it did the morning it shipped. The date is the
 * run's, stamped into SiteCallout.tsx by the orchestrator. It is never the
 * visitor's clock: a visitor in Auckland and a rebuild at 23:00 would both
 * disagree with the archive.
 *
 * @param date YYYY-MM-DD
 */
export function calloutLineFor(date: string, lines: string[] = siteCallout.lines): string {
  const [y, m, d] = date.split('-').map(Number)
  const day = Math.floor(Date.UTC(y, (m || 1) - 1, d || 1) / 86_400_000)
  const index = Number.isFinite(day) ? ((day % lines.length) + lines.length) % lines.length : 0
  return lines[index] ?? ''
}
