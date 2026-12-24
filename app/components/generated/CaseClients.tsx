import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'
import { ClientCell } from './ClientCell'
import { SectionHead } from './SectionHead'

type Project = (typeof projects)[number]

export function CaseClients({ project }: { project: Project }) {
  const clients = project.clients ?? []
  if (clients.length === 0) return null
  return (
    <section
      aria-labelledby="clients-h"
      className={css({ marginTop: { base: '56px', xl: '72px' } })}
    >
      <SectionHead id="clients-h" title="Clients" note={`${clients.length} marks`} />
      <ul
        className={css({
          listStyle: 'none',
          margin: '0px',
          marginTop: '16px',
          padding: '0px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
          gap: '1px',
          bg: 'border',
          border: '1px solid',
          borderColor: 'border',
        })}
      >
        {clients.map((c) => (
          <ClientCell key={c.name} client={c} />
        ))}
      </ul>
    </section>
  )
}
