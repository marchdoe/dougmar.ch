import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'
import { SectionHead, Snow } from './Snow'

type Client = NonNullable<(typeof projects)[number]['clients']>[number]

const wall = css({
  display: 'grid',
  gridTemplateColumns: {
    base: 'repeat(2, minmax(0, 1fr))',
    xl: 'repeat(4, minmax(0, 1fr))',
  },
  columnGap: { base: '20px', xl: '48px' },
  margin: '0',
  marginTop: '24px',
  padding: '0',
  listStyle: 'none',
})

const cell = css({
  display: 'flex',
  alignItems: 'center',
  minHeight: { base: '104px', xl: '136px' },
  borderTop: '1px solid',
  borderTopColor: 'fieldBorder',
})

const logo = css({
  display: 'block',
  width: '100%',
  maxWidth: { base: '130px', xl: '180px' },
  height: { base: '48px', xl: '64px' },
  objectFit: 'contain',
  objectPosition: 'left center',
})

const wordmark = css({
  fontFamily: 'display',
  fontWeight: 'normal',
  fontSize: { base: '18px', xl: '28px' },
  lineHeight: '1.1',
})

function ClientMark({ client }: { client: Client }) {
  if (!client.logo) return <span className={wordmark}>{client.name}</span>
  return <img src={client.logo} alt={client.name} loading="lazy" className={logo} />
}

export function ClientWall({ clients }: { clients: Client[] }) {
  return (
    <Snow>
      <SectionHead>Clients</SectionHead>
      <ul className={wall}>
        {clients.map((client) => (
          <li key={client.name} className={cell}>
            <ClientMark client={client} />
          </li>
        ))}
      </ul>
    </Snow>
  )
}
