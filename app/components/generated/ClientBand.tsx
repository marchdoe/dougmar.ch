import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'
import { SectionHead } from './SectionHead'

type Clients = NonNullable<(typeof projects)[number]['clients']>

function ClientMark({ client }: { client: Clients[number] }) {
  return (
    <li className={css({ display: 'flex', alignItems: 'center', minHeight: '48px' })}>
      {client.logo ? (
        <img
          src={client.logo}
          alt={client.name}
          loading="lazy"
          className={css({
            height: '40px',
            width: 'auto',
            maxWidth: '140px',
            objectFit: 'contain',
          })}
        />
      ) : (
        <span className={css({ fontWeight: 'bold', fontSize: '20px', letterSpacing: '-0.02em' })}>
          {client.name}
        </span>
      )}
    </li>
  )
}

export function ClientBand({ clients }: { clients: Clients }) {
  return (
    <section
      className={css({
        bg: 'surface',
        paddingBlock: { base: '40px', xl: '56px' },
      })}
    >
      <div
        className={css({
          boxSizing: 'border-box',
          width: '100%',
          maxWidth: '1600px',
          marginInline: 'auto',
          paddingInline: { base: '16px', md: '32px', xl: '48px' },
        })}
      >
        <SectionHead title="Clients" />
        <ul
          className={css({
            listStyle: 'none',
            marginTop: '20px',
            paddingLeft: '0',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            columnGap: { base: '32px', xl: '56px' },
            rowGap: '20px',
          })}
        >
          {clients.map((client) => (
            <ClientMark key={client.name} client={client} />
          ))}
        </ul>
      </div>
    </section>
  )
}
