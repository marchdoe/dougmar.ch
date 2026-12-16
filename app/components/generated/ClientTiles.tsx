import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'

type Client = NonNullable<(typeof projects)[number]['clients']>[number]

const h2 = css({
  fontFamily: 'display',
  fontWeight: 'bold',
  textStyle: 'xl',
  color: 'text',
  marginTop: '6',
  marginBottom: '4',
})

const row = css({
  listStyle: 'none',
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
  gap: '12px',
  maxWidth: '900px',
})

const tile = css({
  minHeight: '88px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  paddingInline: '16px',
  paddingBlock: '12px',
  bg: 'text',
  color: 'bg',
  textAlign: 'center',
})

const logo = css({
  maxHeight: '44px',
  maxWidth: '120px',
  width: 'auto',
  height: 'auto',
  display: 'block',
})

const name = css({ fontFamily: 'display', fontWeight: 'bold', fontSize: '18px', lineHeight: '1.2' })

export function ClientTiles({ clients }: { clients: Client[] }) {
  if (clients.length === 0) return null
  return (
    <section>
      <h2 className={h2}>Clients</h2>
      <ul className={row}>
        {clients.map((c) => (
          <li key={c.name} className={tile}>
            {c.logo ? (
              <img src={c.logo} alt={c.name} loading="lazy" className={logo} />
            ) : (
              <span className={name}>{c.name}</span>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}
