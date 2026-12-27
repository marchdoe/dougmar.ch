import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'
import { CaseAside } from './CaseAside'
import { CaseText } from './CaseText'
import { ClientPanel } from './ClientPanel'

type Project = (typeof projects)[number]

export function CaseStudy({ project }: { project: Project }) {
  const clients = project.clients ?? []
  return (
    <div
      className={css({
        maxWidth: '1440px',
        marginInline: 'auto',
        paddingInline: { base: '20px', sm: '48px' },
        paddingBottom: { base: '64px', lg: '96px' },
      })}
    >
      <div
        className={css({
          display: 'grid',
          gridTemplateColumns: {
            base: 'minmax(0, 1fr)',
            lg: 'minmax(0, 1fr) minmax(0, 1fr)',
            xl: 'minmax(0, 1fr) 400px',
          },
          columnGap: { lg: '64px' },
        })}
      >
        <CaseAside project={project} />
        <CaseText project={project} />
      </div>
      {clients.length > 0 ? <ClientPanel clients={clients} /> : null}
    </div>
  )
}
