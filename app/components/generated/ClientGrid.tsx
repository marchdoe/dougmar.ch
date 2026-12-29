import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'
import { Head } from './Head'

type Clients = NonNullable<(typeof projects)[number]['clients']>

const section = css({ marginTop: { base: '56px', lg: '72px' } })

const grid = css({
  listStyle: 'none',
  margin: '0',
  padding: '0',
  display: 'grid',
  gridTemplateColumns: {
    base: 'repeat(2, minmax(0, 1fr))',
    sm: 'repeat(4, minmax(0, 1fr))',
    lg: 'repeat(6, minmax(0, 1fr))',
  },
  gap: '3px',
})

const cell = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: { base: '112px', lg: '136px' },
  padding: '14px',
  bg: 'surface',
  textAlign: 'center',
})

const logo = css({
  display: 'block',
  width: '100%',
  maxWidth: '132px',
  height: '52px',
  objectFit: 'contain',
})

const name = css({
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: { base: '18px', lg: '20px' },
  lineHeight: '1.15',
})

export function ClientGrid({ clients = [] }: { clients?: Clients }) {
  if (clients.length === 0) return null
  return (
    <section className={section}>
      <Head>Clients</Head>
      <ul className={grid}>
        {clients.map((client) => (
          <li key={client.name} className={cell}>
            {client.logo ? (
              <img src={client.logo} alt={client.name} loading="lazy" className={logo} />
            ) : (
              <span className={name}>{client.name}</span>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}
