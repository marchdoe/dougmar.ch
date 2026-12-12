import { experiments, featuredProject, projects, selectedWork } from '../../content/projects'

export type Project = (typeof projects)[number]

const ordered: (Project | undefined)[] = [featuredProject, ...selectedWork, ...experiments]

export const parts: Project[] = ordered.filter((p): p is Project => p !== undefined)

export function partNumber(slug: string): number {
  return parts.findIndex((p) => p.slug === slug) + 1
}

export function findProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}
