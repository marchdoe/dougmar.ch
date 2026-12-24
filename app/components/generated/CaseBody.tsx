import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'
import { CaseNarrative } from './CaseNarrative'
import { CaseSpec } from './CaseSpec'

type Project = (typeof projects)[number]

export function CaseBody({ project }: { project: Project }) {
  return (
    <section
      className={css({
        marginTop: { base: '40px', xl: '48px' },
        display: 'grid',
        gridTemplateColumns: {
          base: '1fr',
          md: 'minmax(0, 7fr) minmax(0, 5fr)',
          xl: 'repeat(12, minmax(0, 1fr))',
        },
        gap: { base: '40px', md: '48px', xl: '24px' },
        alignItems: 'start',
      })}
    >
      <div className={css({ gridColumn: { xl: '1 / span 7' }, gridRow: { md: '1' } })}>
        <CaseNarrative project={project} />
      </div>
      <div
        className={css({
          gridColumn: { xl: '9 / span 4' },
          position: { md: 'sticky' },
          top: { md: '24px' },
        })}
      >
        <CaseSpec project={project} />
      </div>
    </section>
  )
}
