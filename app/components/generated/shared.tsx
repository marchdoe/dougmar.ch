export type ClientItem = { name: string; logo?: string }

export type WorkItem = {
  slug: string
  title: string
  type: string
  year: number
  role?: string
  clients?: ClientItem[]
}

export type CaseItem = {
  slug: string
  title: string
  type: string
  year: number
  depth: 'full' | 'lightweight'
  role?: string
  timeline?: string
  status?: string
  problem?: string
  approach?: string
  outcome?: string
  stack?: string[]
  liveUrl?: string
  externalUrl?: string
  description?: string
  clients?: ClientItem[]
}

const LONG_DASH = String.fromCharCode(8212)

// Content prose can carry a long dash; it prints as a comma so the copy reads plainly.
export function plain(text: string | undefined): string {
  return (text ?? '')
    .split(LONG_DASH)
    .map((s) => s.trim())
    .join(', ')
}

export function joinParts(parts: Array<string | undefined>, sep = ' · '): string {
  return parts.filter((p): p is string => Boolean(p && p.trim())).join(sep)
}

export function firstSentence(text: string | undefined): string {
  const source = text ?? ''
  const i = source.indexOf('. ')
  return i === -1 ? source : source.slice(0, i + 1)
}
