import type { projects } from '../../content/projects'

export type Project = (typeof projects)[number]
export type MetaItem = { label: string; value: string }

export function field(project: Project, key: string): string {
  const value: unknown = (project as unknown as Record<string, unknown>)[key]
  return typeof value === 'string' ? value : ''
}

function present(items: MetaItem[]): MetaItem[] {
  return items.filter((item) => item.value !== '')
}

export function featuredMeta(project: Project): MetaItem[] {
  return present([
    { label: 'Role', value: field(project, 'role') },
    { label: 'Since', value: String(project.year) },
    { label: 'Status', value: field(project, 'status') },
  ])
}

export function caseMeta(project: Project): MetaItem[] {
  return present([
    { label: 'Type', value: String(project.type) },
    { label: 'Year', value: String(project.year) },
    { label: 'Role', value: field(project, 'role') },
    { label: 'Timeline', value: field(project, 'timeline') },
    { label: 'Status', value: field(project, 'status') },
  ])
}

export function narrative(project: Project): MetaItem[] {
  return present([
    { label: 'Overview', value: field(project, 'description') },
    { label: 'Problem', value: field(project, 'problem') },
    { label: 'Approach', value: field(project, 'approach') },
    { label: 'Outcome', value: field(project, 'outcome') },
  ])
}

export function outbound(project: Project): string {
  return field(project, 'liveUrl') || field(project, 'externalUrl')
}

export function summary(project: Project): string {
  return field(project, 'problem') || field(project, 'description')
}
