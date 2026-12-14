import { identity } from '../../content/about'
import type { projects } from '../../content/projects'
import { CardFront, Statement } from './CardFront'
import { ProjectHeading } from './Headings'

type P = (typeof projects)[number]

// Content prose may carry a spaced dash; it is set as a comma on the page.
function firstLine(p: P): string {
  const text = (p.description ?? p.problem ?? '').replace(/\s*\u2014\s*|\s+\u2013\s+/g, ', ')
  return text.split(/(?<=[.!?])\s/)[0] ?? ''
}

export function WorkFront({ project }: { project: P }) {
  return (
    <CardFront
      badge={`${project.type}, ${project.year}`}
      title={<ProjectHeading title={project.title} />}
      role={`${identity.name}, ${identity.role}`}
    >
      <Statement>{firstLine(project)}</Statement>
    </CardFront>
  )
}
