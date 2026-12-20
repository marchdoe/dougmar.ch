import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'
import { CaseLinks } from './CaseLinks'
import { CaseSection } from './CaseSection'
import { CaseStack } from './CaseStack'
import { ClientGrid } from './ClientGrid'

type Project = (typeof projects)[number]

const text = (value?: string) => value ?? ''

export function CaseBody({ project }: { project: Project }) {
  const sections = [
    { label: 'Overview', body: text(project.description) },
    { label: 'Problem', body: text(project.problem) },
    { label: 'Approach', body: text(project.approach) },
    { label: 'Outcome', body: text(project.outcome) },
  ].filter((s) => s.body !== '')
  return (
    <section
      className={css({
        bg: 'field',
        color: 'fieldInk',
        paddingInline: { base: '20px', sm: '40px', lg: '64px' },
        paddingTop: { base: '16px', lg: '40px' },
        paddingBottom: { base: '64px', lg: '104px' },
      })}
    >
      {sections.map((s) => (
        <CaseSection key={s.label} label={s.label} text={s.body} />
      ))}
      <ClientGrid clients={project.clients} />
      <CaseStack stack={project.stack} />
      <CaseLinks project={project} />
    </section>
  )
}
