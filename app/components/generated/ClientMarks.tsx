import { css } from '../../../styled-system/css'

type Client = { name: string; logo?: string }

export function ClientMarks({ clients }: { clients: Client[] }) {
  if (clients.length === 0) return null
  return (
    <div
      className={css({
        marginTop: '24px',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        rowGap: '16px',
        columnGap: '28px',
      })}
    >
      {clients.map((client) =>
        client.logo ? (
          <img
            key={client.name}
            src={client.logo}
            alt={client.name}
            className={css({
              height: '28px',
              width: 'auto',
              maxWidth: '120px',
              objectFit: 'contain',
            })}
          />
        ) : (
          <span
            key={client.name}
            className={css({
              fontSize: '13px',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              color: 'textMuted',
            })}
          >
            {client.name}
          </span>
        )
      )}
    </div>
  )
}
