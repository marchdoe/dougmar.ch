import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'

type Clients = (typeof projects)[number]['clients']

export function ClientGrid({ clients }: { clients?: Clients }) {
  if (!clients || clients.length === 0) return null
  return (
    <section
      className={css({
        bg: 'field',
        color: 'fieldInk',
        marginTop: '48px',
        paddingTop: '24px',
        paddingBottom: '24px',
        paddingInline: { base: '20px', md: '28px' },
      })}
    >
      <div
        className={css({
          fontSize: '13px',
          fontWeight: 'bold',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          color: 'fieldInkMuted',
          marginBottom: '16px',
        })}
      >
        Clients
      </div>
      <ul
        className={css({
          display: 'grid',
          gridTemplateColumns: { base: '1fr 1fr', md: 'repeat(4, minmax(0, 1fr))' },
          columnGap: '24px',
          rowGap: '20px',
          alignItems: 'center',
          paddingLeft: '0',
        })}
      >
        {clients.map((c) => (
          <li
            key={c.name}
            className={css({
              listStyle: 'none',
              minHeight: '44px',
              display: 'flex',
              alignItems: 'center',
            })}
          >
            {c.logo ? (
              <img
                src={c.logo}
                alt={c.name}
                loading="lazy"
                className={css({ height: '32px', width: 'auto', maxWidth: '100%' })}
              />
            ) : (
              <span
                className={css({ fontFamily: 'display', fontWeight: 'bold', fontSize: 'base' })}
              >
                {c.name}
              </span>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}
