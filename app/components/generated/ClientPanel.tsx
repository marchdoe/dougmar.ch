import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'

type Client = NonNullable<(typeof projects)[number]['clients']>[number]

const cell = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: '96px',
  minWidth: '0',
  textAlign: 'center',
  textStyle: { base: 'md', sm: 'lg' },
  fontFamily: 'display',
  fontWeight: 'bold',
  lineHeight: '1.1',
})

export function ClientPanel({ clients }: { clients: Client[] }) {
  return (
    <section
      className={css({
        bg: 'field',
        color: 'fieldInk',
        marginTop: { base: '7', lg: '8' },
        padding: { base: '24px', lg: '48px' },
      })}
    >
      <h2
        className={css({
          fontSize: { base: '34px', sm: '42px', xl: '48px' },
          lineHeight: '1',
          fontFamily: 'display',
          fontWeight: 'bold',
          color: 'fieldInk',
          marginBottom: '4',
        })}
      >
        Clients
      </h2>
      <ul
        className={css({
          listStyle: 'none',
          margin: '0',
          padding: '0',
          display: 'grid',
          gridTemplateColumns: {
            base: 'repeat(2, minmax(0, 1fr))',
            sm: 'repeat(3, minmax(0, 1fr))',
            lg: 'repeat(5, minmax(0, 1fr))',
          },
          columnGap: { base: '20px', lg: '48px' },
          rowGap: '16px',
        })}
      >
        {clients.map((client) => (
          <li key={client.name} className={cell}>
            {client.logo ? (
              <img
                src={client.logo}
                alt={client.name}
                loading="lazy"
                className={css({ width: '100%', height: '56px', objectFit: 'contain' })}
              />
            ) : (
              client.name
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}
