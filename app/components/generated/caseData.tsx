import type { projects } from '../../content/projects'

export type Project = (typeof projects)[number]

type Draft = { label: string; value: string | undefined }

function present(drafts: Draft[]) {
  return drafts.flatMap(({ label, value }) => (value ? [{ label, value }] : []))
}

export function chaptersOf(project: Project) {
  return present([
    { label: 'Problem', value: project.problem },
    { label: 'The project', value: project.description },
    { label: 'Approach', value: project.approach },
    { label: 'Outcome', value: project.outcome },
  ])
}

export function factsOf(project: Project) {
  return present([
    { label: 'Type', value: project.type },
    { label: 'Year', value: String(project.year) },
    { label: 'Role', value: project.role },
    { label: 'Timeline', value: project.timeline },
    { label: 'Status', value: project.status },
  ])
}

export function linksOf(project: Project) {
  return present([
    { label: `Visit ${project.title}`, value: project.liveUrl ?? project.externalUrl },
    { label: 'Code on GitHub', value: project.githubUrl },
  ])
}
