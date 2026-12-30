import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'
import { BlueLine } from './BlueLine'
import { CaseAside } from './CaseAside'
import { CaseFacts } from './CaseFacts'
import { CaseNarrative } from './CaseNarrative'
import { Rail } from './Rail'

type Project = (typeof projects)[number]

export function CaseStudy({ project }: { project: Project }) {
  return (
    <>
      <CaseFacts project={project} />
      <BlueLine />
      <Rail>
        <div
          className={css({
            display: 'grid',
            gridTemplateColumns: {
              base: 'minmax(0, 1fr)',
              xl: 'minmax(0, 7fr) minmax(0, 5fr)',
            },
            gap: { base: '40px', xl: '64px' },
            paddingTop: { base: '40px', xl: '64px' },
          })}
        >
          <CaseNarrative project={project} />
          <CaseAside project={project} />
        </div>
      </Rail>
    </>
  )
}
