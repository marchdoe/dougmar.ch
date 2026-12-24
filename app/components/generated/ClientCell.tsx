import { css } from '../../../styled-system/css'

type Client = { name: string; logo?: string }

export function ClientCell({ client }: { client: Client }) {
  return (
    <li
      className={css({
        bg: 'surface',
        minHeight: '96px',
        padding: '16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        fontSize: '15px',
        fontWeight: 'bold',
        color: 'text',
      })}
    >
      {client.logo ? (
        <img
          src={client.logo}
          alt={client.name}
          loading="lazy"
          className={css({ maxHeight: '40px', maxWidth: '100%', objectFit: 'contain' })}
        />
      ) : (
        client.name
      )}
    </li>
  )
}
