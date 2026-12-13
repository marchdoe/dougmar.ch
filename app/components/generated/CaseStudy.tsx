import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'
import { ClientGrid } from './ClientGrid'
import { Narrative } from './Narrative'

type Project = (typeof projects)[number]

export function CaseStudy({ project }: { project: Project }) {
  return (
    <div
      className={css({
        display: 'grid',
        gridTemplateColumns: { base: 'minmax(0, 1fr)', xl: 'minmax(0, 60ch) minmax(0, 1fr)' },
        columnGap: '64px',
        alignItems: 'start',
      })}
    >
      <Narrative project={project} />
      <ClientGrid project={project} />
    </div>
  )
}
