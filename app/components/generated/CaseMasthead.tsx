import { identity } from '../../content/about'
import { type CaseProject, dayForYear, monthFor } from './months'
import { TitleSheet } from './TitleSheet'

export function CaseMasthead({ project }: { project: CaseProject }) {
  const month = monthFor(project.slug)
  return (
    <TitleSheet
      month={month}
      ground={month.ground}
      title={project.title}
      meta={`${project.type}, ${project.year}`}
      note={`${identity.name}, ${identity.role}`}
      circled={dayForYear(project.year)}
    />
  )
}
