import type { Project } from '../../content/projects'

export function projectText(p: Project, key: string): string {
  const v: unknown = (p as unknown as Record<string, unknown>)[key]
  return typeof v === 'string' ? v : ''
}
