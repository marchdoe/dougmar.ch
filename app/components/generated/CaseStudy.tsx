import { css } from '../../../styled-system/css'
import { ClientRow } from './ClientRow'
import { NarrativeSection } from './NarrativeSection'
import type { ticketList } from './order'
import { ProjectLinks, ProjectMeta } from './ProjectLinks'

type Project = (typeof ticketList)[number]

export function CaseStudy({ project }: { project: Project }) {
  const sections =
    project.depth === 'full'
      ? [
          { label: 'Problem', text: project.problem ?? '' },
          { label: 'Approach', text: project.approach ?? '' },
          { label: 'Outcome', text: project.outcome ?? '' },
        ]
      : [{ label: 'The experiment', text: project.description ?? '' }]
  return (
    <div
      className={css({
        bg: 'field',
        color: 'fieldInk',
        borderTopWidth: '2px',
        borderTopStyle: 'dashed',
        borderTopColor: 'fieldBorder',
        paddingInline: { base: '20px', md: '40px', xl: '56px' },
        paddingBottom: '40px',
      })}
    >
      <ProjectMeta project={project} />
      {sections
        .filter((section) => section.text)
        .map((section) => (
          <NarrativeSection key={section.label} label={section.label} text={section.text} />
        ))}
      <ClientRow project={project} />
      <ProjectLinks project={project} />
    </div>
  )
}
