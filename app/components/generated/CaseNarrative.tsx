import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'
import { SectionHead } from './SectionHead'

type Project = (typeof projects)[number]

const lead = css({
  fontSize: { base: '20px', md: '22px' },
  lineHeight: '1.5',
  fontWeight: '500',
  maxWidth: '46ch',
})

const chapters = css({
  '& > section + section': { marginTop: '56px' },
  '& > p + section': { marginTop: '56px' },
})

const copy = css({
  marginTop: '16px',
  fontSize: '18px',
  lineHeight: '1.5',
  maxWidth: '50ch',
})

export function CaseNarrative({ project }: { project: Project }) {
  const parts = [
    { head: 'Problem', body: project.problem },
    { head: 'Approach', body: project.approach },
    { head: 'Outcome', body: project.outcome },
  ].filter((part) => part.body)

  return (
    <div className={chapters}>
      {project.description ? <p className={lead}>{project.description}</p> : null}
      {parts.map((part) => (
        <section key={part.head}>
          <SectionHead>{part.head}</SectionHead>
          <p className={copy}>{part.body}</p>
        </section>
      ))}
    </div>
  )
}
