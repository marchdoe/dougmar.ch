import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'
import { CaseLinks } from './CaseLinks'
import { CaseMeta } from './CaseMeta'
import { HangingSection } from './HangingSection'

type Project = (typeof projects)[number]

const body = css({
  gridColumn: '2',
  gridRow: { base: '2', md: '1 / span 2' },
  minWidth: '0px',
  paddingBottom: { base: '56px', md: '80px' },
  '& > section:first-child': { marginTop: { base: '40px', md: '0px' } },
})

const copy = css({
  maxWidth: '56ch',
  fontSize: { base: '16px', md: '18px' },
  lineHeight: { base: '25px', md: '28px' },
  whiteSpace: 'pre-line',
})

export function CaseStudy({ project }: { project: Project }) {
  const parts = [
    { title: 'The project', text: project.description },
    { title: 'Problem', text: project.problem },
    { title: 'Approach', text: project.approach },
    { title: 'Outcome', text: project.outcome },
  ]
  return (
    <>
      <CaseMeta project={project} />
      <div className={body}>
        {parts.map(({ title, text }) =>
          text ? (
            <HangingSection key={title} title={title}>
              <p className={copy}>{text}</p>
            </HangingSection>
          ) : null
        )}
        <CaseLinks liveUrl={project.liveUrl ?? project.externalUrl} githubUrl={project.githubUrl} />
      </div>
    </>
  )
}
