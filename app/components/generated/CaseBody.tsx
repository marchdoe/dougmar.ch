import type { projects } from '../../content/projects'
import { NarrativeBand } from './NarrativeBand'
import { StackBand } from './StackBand'

type Project = (typeof projects)[number]
type Band = { label: string; body: string }

function bandsFor(project: Project): Band[] {
  const parts = [
    { label: 'Problem', body: project.problem },
    { label: 'Approach', body: project.approach },
    { label: 'Outcome', body: project.outcome },
  ].filter((b): b is Band => Boolean(b.body))
  const fallback = [{ label: 'Overview', body: project.description ?? '' }].filter(
    (b) => b.body !== ''
  )
  return parts.length > 0 ? parts : fallback
}

export function CaseBody({ project }: { project: Project }) {
  return (
    <>
      {bandsFor(project).map((b, i) => (
        <NarrativeBand key={b.label} label={b.label} body={b.body} onField={i % 2 === 0} />
      ))}
      <StackBand
        stack={project.stack}
        liveUrl={project.liveUrl ?? project.externalUrl}
        githubUrl={project.githubUrl}
      />
    </>
  )
}
