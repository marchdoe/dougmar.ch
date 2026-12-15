import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'
import { CaseFacts } from './CaseFacts'
import { CaseLinks } from './CaseLinks'
import { CaseNarrative } from './CaseNarrative'
import { ClientBand } from './ClientBand'

type Project = (typeof projects)[number]

const body = css({
  display: 'grid',
  gridTemplateColumns: {
    base: 'minmax(0, 1fr)',
    md: 'minmax(0, 1fr) 260px',
    xl: 'minmax(0, 37rem) minmax(0, 1fr)',
  },
  columnGap: { md: '40px', xl: '64px' },
  rowGap: '48px',
  paddingBlock: { base: '40px', md: '64px' },
  paddingInline: { base: '20px', md: '48px', xl: 'calc(4.3 * var(--ft))' },
})

export function CaseStudy({ project }: { project: Project }) {
  return (
    <>
      <div className={body}>
        <div>
          <CaseNarrative project={project} />
          <CaseLinks project={project} />
        </div>
        <CaseFacts project={project} />
      </div>
      {project.clients?.length ? <ClientBand clients={project.clients} /> : null}
    </>
  )
}
