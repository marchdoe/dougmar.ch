import { css } from '../../../styled-system/css'
import { Label } from './Label'
import type { ClientItem } from './shared'

export function ClientRoll({ clients }: { clients: ClientItem[] }) {
  if (clients.length === 0) return null
  return (
    <section
      className={css({
        marginTop: '6',
        bg: 'surface',
        border: '1px solid',
        borderColor: 'borderStrong',
        paddingBlock: '4',
        paddingInline: '4',
      })}
    >
      <Label block className={css({ color: 'text', marginBottom: '2' })}>
        Clients
      </Label>
      <ul className={css({ listStyle: 'none', columns: { base: 2, md: 3 }, columnGap: '24px' })}>
        {clients.map((c) => (
          <li
            key={c.name}
            className={css({
              display: 'flex',
              alignItems: 'center',
              minHeight: '44px',
              textStyle: 'sm',
              color: 'textMuted',
              borderBottom: '1px solid',
              borderBottomColor: 'border',
              breakInside: 'avoid',
            })}
          >
            {c.logo ? (
              <img
                src={c.logo}
                alt={c.name}
                loading="lazy"
                className={css({ height: '28px', width: 'auto', maxWidth: '100%' })}
              />
            ) : (
              c.name
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}
