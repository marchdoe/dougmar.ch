import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'

type Clients = NonNullable<(typeof projects)[number]['clients']>

export function ClientList({ clients }: { clients: Clients }) {
  return (
    <section>
      <h2
        className={css({
          textStyle: 'xl',
          fontFamily: 'display',
          fontWeight: 'normal',
          lineHeight: '1.12',
          marginBottom: '20px',
        })}
      >
        Clients
      </h2>
      <ul
        className={css({
          listStyle: 'none',
          display: 'grid',
          gridTemplateColumns: {
            base: 'repeat(2, minmax(0, 1fr))',
            sm: 'repeat(3, minmax(0, 1fr))',
          },
          columnGap: '28px',
          rowGap: '28px',
          alignItems: 'center',
        })}
      >
        {clients.map((client) => (
          <li
            key={client.name}
            className={css({ fontSize: '16px', fontWeight: '600', lineHeight: '1.35' })}
          >
            {client.logo ? (
              <img
                src={client.logo}
                alt={client.name}
                loading="lazy"
                className={css({
                  display: 'block',
                  height: '40px',
                  width: 'auto',
                  maxWidth: '100%',
                  objectFit: 'contain',
                  objectPosition: 'left center',
                })}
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
