import { css } from '../../../styled-system/css'
import type { ProjectRecord } from './chapters'
import { SectionHead } from './SectionHead'

type Client = NonNullable<ProjectRecord['clients']>[number]

function ClientTile({ client }: { client: Client }) {
  return (
    <li
      className={css({
        minWidth: '0',
        bg: 'field',
        color: 'fieldInk',
        aspectRatio: '3/2',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '3',
        textAlign: 'center',
      })}
    >
      {client.logo ? (
        <img
          src={client.logo}
          alt={client.name}
          loading="lazy"
          className={css({ maxWidth: '100%', maxHeight: '48px', objectFit: 'contain' })}
        />
      ) : (
        <span
          className={css({
            fontFamily: 'display',
            fontStyle: 'italic',
            fontWeight: 'bold',
            fontSize: { base: 'sm', md: 'base' },
            lineHeight: '1.15',
          })}
        >
          {client.name}
        </span>
      )}
    </li>
  )
}

export function CaseClients({ clients }: { clients: Client[] }) {
  if (clients.length === 0) return null
  return (
    <div className={css({ gridColumn: '1 / -1', minWidth: '0', marginTop: '6' })}>
      <SectionHead id="clients-head" title="Clients" note={`${clients.length} names`} />
      <ul
        className={css({
          listStyle: 'none',
          display: 'grid',
          gridTemplateColumns: {
            base: 'repeat(2, minmax(0, 1fr))',
            md: 'repeat(3, minmax(0, 1fr))',
            lg: 'repeat(5, minmax(0, 1fr))',
          },
          gap: '12px',
        })}
      >
        {clients.map((c) => (
          <ClientTile key={c.name} client={c} />
        ))}
      </ul>
    </div>
  )
}
