import { css } from '../../../styled-system/css'
import type { Project } from './caseData'

const panel = css({
  marginTop: { base: '64px', xl: '96px' },
  paddingInline: { base: '18px', md: '32px', xl: '48px' },
  paddingTop: { base: '28px', xl: '44px' },
  paddingBottom: { base: '32px', xl: '52px' },
  bg: 'field',
  color: 'fieldInk',
})

const heading = css({
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: { base: '28px', xl: '36px' },
  lineHeight: '1.15',
  letterSpacing: '-0.03em',
  marginBottom: { base: '20px', xl: '28px' },
})

const grid = css({
  display: 'grid',
  gridTemplateColumns: {
    base: 'repeat(2, minmax(0, 1fr))',
    md: 'repeat(4, minmax(0, 1fr))',
    xl: 'repeat(6, minmax(0, 1fr))',
  },
  columnGap: { base: '24px', xl: '48px' },
  rowGap: { base: '28px', xl: '40px' },
  alignItems: 'center',
  listStyle: 'none',
  margin: '0px',
  padding: '0px',
})

const name = css({ fontSize: '16px', lineHeight: '1.3', fontWeight: 'bold' })

const logo = css({ display: 'block', width: '100%', height: '48px', objectFit: 'contain' })

export function ClientPanel({ clients }: { clients: NonNullable<Project['clients']> }) {
  if (clients.length === 0) return null
  return (
    <section className={panel}>
      <h2 className={heading}>Clients</h2>
      <ul className={grid}>
        {clients.map((client) => (
          <li key={client.name} className={name}>
            {client.logo ? (
              <img src={client.logo} alt={client.name} loading="lazy" className={logo} />
            ) : (
              client.name
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}
