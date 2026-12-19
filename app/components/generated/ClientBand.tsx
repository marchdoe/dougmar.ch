import { css, cx } from '../../../styled-system/css'
import { capClass } from './cap'
import type { Track } from './tracks'

type Client = NonNullable<Track['project']['clients']>[number]

function ClientMark({ client }: { client: Client }) {
  return (
    <li
      className={css({
        display: 'flex',
        alignItems: 'center',
        minHeight: '72px',
        borderTop: '1px solid',
        borderTopColor: 'borderStrong',
        paddingTop: '12px',
      })}
    >
      {client.logo ? (
        <img
          src={client.logo}
          alt={client.name}
          loading="lazy"
          className={css({ height: '40px', width: 'auto', maxWidth: '100%' })}
        />
      ) : (
        <span
          className={css({
            fontFamily: 'display',
            fontWeight: '600',
            fontSize: '22px',
            lineHeight: '1.1',
          })}
        >
          {client.name}
        </span>
      )}
    </li>
  )
}

export function ClientBand({ clients }: { clients: Client[] }) {
  if (clients.length === 0) return null
  return (
    <section
      className={css({
        bg: 'bgAlt',
        color: 'text',
        borderTop: '3px solid',
        borderTopColor: 'borderStrong',
        paddingInline: { base: '16px', md: '32px', xl: '64px' },
        paddingBlock: { base: '40px', xl: '64px' },
      })}
    >
      <div className={cx(capClass, css({ color: 'textMuted', marginBottom: '24px' }))}>Clients</div>
      <ul
        className={css({
          listStyle: 'none',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
          columnGap: '32px',
          rowGap: '24px',
        })}
      >
        {clients.map((client) => (
          <ClientMark key={client.name} client={client} />
        ))}
      </ul>
    </section>
  )
}
