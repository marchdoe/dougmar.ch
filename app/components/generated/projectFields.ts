import type { projects } from '../../content/projects'

export type Project = (typeof projects)[number]

export function field(p: Project, key: string): string {
  const v = (p as unknown as Record<string, unknown>)[key]
  return typeof v === 'string' ? v : ''
}
