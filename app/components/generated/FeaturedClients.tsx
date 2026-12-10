import { css } from '../../../styled-system/css'

type ClientName = { name: string }

export function FeaturedClients({ clients }: { clients: ClientName[] }) {
  if (clients.length === 0) return null
  return (
    <div
      className={css({
        marginTop: '16px',
        display: 'flex',
        flexWrap: 'wrap',
        rowGap: '8px',
        columnGap: '10px',
      })}
    >
      {clients.map((client) => (
        <span
          key={client.name}
          className={css({
            fontSize: '12px',
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            color: 'fieldInkMuted',
            borderWidth: '1px',
            borderStyle: 'solid',
            borderColor: 'fieldBorder',
            borderRadius: 'sm',
            paddingBlock: '5px',
            paddingInline: '9px',
          })}
        >
          {client.name}
        </span>
      ))}
    </div>
  )
}
