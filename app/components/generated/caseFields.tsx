import type { projects } from '../../content/projects'

export type Project = (typeof projects)[number]

export function field(project: Project, key: string): string {
  const rec: Record<string, unknown> = { ...project }
  const value = rec[key]
  return typeof value === 'string' ? value : ''
}
