import { css } from '../../../styled-system/css'

type Client = { name: string; logo?: string }

export function ClientGrid({ clients = [] }: { clients?: Client[] }) {
  if (clients.length === 0) return null
  return (
    <div className={css({ paddingTop: '40px' })}>
      <div
        className={css({
          fontSize: '13px',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          fontWeight: '600',
          color: 'fieldInkMuted',
          marginBottom: '12px',
        })}
      >
        Clients
      </div>
      <ul
        className={css({
          display: 'grid',
          gridTemplateColumns: {
            base: 'repeat(2, minmax(0, 1fr))',
            md: 'repeat(4, minmax(0, 1fr))',
          },
          columnGap: '24px',
          borderBottom: '1px solid',
          borderBottomColor: 'fieldBorder',
        })}
      >
        {clients.map((c) => (
          <li
            key={c.name}
            className={css({
              display: 'flex',
              alignItems: 'center',
              minHeight: '96px',
              paddingBlock: '20px',
              borderTop: '1px solid',
              borderTopColor: 'fieldBorder',
            })}
          >
            {c.logo ? (
              <img
                src={c.logo}
                alt={c.name}
                loading="lazy"
                className={css({ maxHeight: '40px', maxWidth: '140px', objectFit: 'contain' })}
              />
            ) : (
              <span className={css({ fontFamily: 'display', fontSize: '20px', lineHeight: '1.2' })}>
                {c.name}
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
