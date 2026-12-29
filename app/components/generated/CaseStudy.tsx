import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'
import { CaseNarrative } from './CaseNarrative'
import { ClientBand } from './ClientBand'
import { Readings } from './Readings'

type Project = (typeof projects)[number]

function CaseFacts({ project }: { project: Project }) {
  const rows = [
    { label: 'Type', value: project.type },
    { label: 'Year', value: String(project.year) },
    { label: 'Role', value: project.role },
    { label: 'Timeline', value: project.timeline },
    { label: 'Status', value: project.status },
    { label: 'Stack', value: project.stack?.join(', ') },
  ]
  return (
    <aside
      className={css({
        gridColumn: { md: '2' },
        gridRow: { md: '1' },
        alignSelf: 'start',
        position: { base: 'static', md: 'sticky' },
        top: { md: '32px' },
      })}
    >
      <Readings rows={rows} />
    </aside>
  )
}

export function CaseStudy({ project }: { project: Project }) {
  return (
    <>
      <div
        className={css({
          boxSizing: 'border-box',
          width: '100%',
          maxWidth: '1600px',
          marginInline: 'auto',
          paddingTop: { base: '24px', md: '40px', xl: '48px' },
          paddingBottom: { base: '56px', md: '80px', xl: '112px' },
          paddingInline: { base: '16px', md: '32px', xl: '48px' },
          display: 'grid',
          gridTemplateColumns: {
            base: 'minmax(0, 1fr)',
            md: 'minmax(0, 1fr) 240px',
            xl: 'minmax(0, 1fr) 280px',
          },
          columnGap: { md: '48px', xl: '64px' },
          rowGap: '40px',
        })}
      >
        <CaseFacts project={project} />
        <div className={css({ minWidth: '0', gridColumn: { md: '1' }, gridRow: { md: '1' } })}>
          <CaseNarrative project={project} />
        </div>
      </div>
      {project.clients ? <ClientBand clients={project.clients} /> : null}
    </>
  )
}
