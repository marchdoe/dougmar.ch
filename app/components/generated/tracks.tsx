import { experiments, featuredProject, selectedWork } from '../../content/projects'

type Project = (typeof experiments)[number]

export type Track = { no: string; side: 'a' | 'b'; project: Project }

const sideAProjects: Project[] = featuredProject ? [featuredProject, ...selectedWork] : selectedWork

export const sideATracks: Track[] = sideAProjects.map(
  (project, i): Track => ({ no: `A${i + 1}`, side: 'a', project })
)

export const sideBTracks: Track[] = experiments.map(
  (project, i): Track => ({ no: `B${i + 1}`, side: 'b', project })
)

export const allTracks: Track[] = [...sideATracks, ...sideBTracks]

export function findTrack(slug: string): Track | undefined {
  return allTracks.find((track) => track.project.slug === slug)
}

export function yearRange(list: Track[]): string {
  const years = list.map((track) => track.project.year)
  if (years.length === 0) return ''
  const lo = Math.min(...years)
  const hi = Math.max(...years)
  return lo === hi ? `${lo}` : `${lo}–${hi}`
}

export function textField(project: Project, key: string): string {
  const value: unknown = (project as unknown as Record<string, unknown>)[key]
  return typeof value === 'string' ? value : ''
}
