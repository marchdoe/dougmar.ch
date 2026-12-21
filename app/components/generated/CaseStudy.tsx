import { css } from '../../../styled-system/css'
import { CaseAside } from './CaseAside'
import type { Project } from './caseFields'
import { CaseNarrative } from './CaseNarrative'

const wrap = css({
  paddingTop: { base: '64px', md: '80px', xl: '112px' },
  paddingBottom: { base: '56px', md: '64px', xl: '80px' },
  paddingInline: { base: '16px', md: '32px', xl: '48px' },
  display: 'grid',
  gridTemplateColumns: { base: 'minmax(0, 1fr)', xl: 'minmax(0, 40em) minmax(0, 1fr)' },
  columnGap: '64px',
  rowGap: '48px',
  alignItems: 'start',
})

export function CaseStudy({ project }: { project: Project }) {
  return (
    <section className={wrap} aria-label="Case study">
      <CaseNarrative project={project} />
      <CaseAside project={project} />
    </section>
  )
}
