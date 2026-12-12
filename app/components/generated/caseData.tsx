import type { Project } from './parts'

type Detailed = Project & { timeline?: unknown; status?: unknown }

function text(v: unknown): string {
  return typeof v === 'string' ? v : ''
}

export function caseMeta(p: Detailed, n: number) {
  return [
    { label: 'Part no.', value: String(n) },
    { label: 'Type', value: text(p.type) },
    { label: 'Year', value: String(p.year) },
    { label: 'Role', value: text(p.role) },
    { label: 'Timeline', value: text(p.timeline) },
    { label: 'Status', value: text(p.status) },
  ]
}

export function caseNotes(p: Detailed) {
  const summary = p.depth === 'lightweight' ? text(p.description) : ''
  return [
    { label: 'Problem', text: text(p.problem) },
    { label: 'Approach', text: text(p.approach) },
    { label: 'Outcome', text: text(p.outcome) },
    { label: 'Description', text: summary },
  ].filter((note) => note.text)
}

export function caseLinks(p: Detailed) {
  return [
    { label: 'Live', text: 'Open the live site ↗', href: text(p.liveUrl) },
    { label: 'Source', text: 'Open the source ↗', href: text(p.githubUrl) },
    { label: 'Elsewhere', text: 'Open the project page ↗', href: text(p.externalUrl) },
  ].filter((l) => l.href)
}
