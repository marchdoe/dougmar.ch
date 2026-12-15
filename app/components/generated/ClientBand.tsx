import type { CSSProperties } from 'react'
import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'
import { SectionHead } from './SectionHead'

type Clients = NonNullable<(typeof projects)[number]['clients']>

const band = css({
  bg: 'bgAlt',
  paddingTop: { base: '48px', md: '64px' },
  paddingBottom: { base: '32px', md: '40px' },
  paddingInline: { base: '20px', md: '48px', xl: 'calc(4.3 * var(--ft))' },
})

const grid = css({
  marginTop: '24px',
  display: 'grid',
  gridTemplateColumns: {
    base: 'repeat(2, minmax(0, 1fr))',
    md: 'repeat(var(--cols-md), minmax(0, 1fr))',
    xl: 'repeat(var(--cols-xl), minmax(0, 1fr))',
  },
  columnGap: { base: '16px', md: '48px', xl: '32px' },
  rowGap: '16px',
})

const cell = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-start',
  minHeight: '88px',
})

const mark = css({
  display: 'block',
  width: 'auto',
  height: 'auto',
  maxWidth: 'min(100%, 160px)',
  maxHeight: '48px',
})

const name = css({
  fontFamily: 'display',
  fontWeight: '600',
  fontSize: { base: '20px', md: '24px' },
  lineHeight: '1.15',
})

// The first column count that divides the client set evenly, so the last row
// ends full instead of trailing off into empty ground.
function evenColumns(count: number, options: number[], fallback: number) {
  return options.find((columns) => count % columns === 0) ?? fallback
}

export function ClientBand({ clients }: { clients: Clients }) {
  const columns = {
    '--cols-md': evenColumns(clients.length, [3, 4, 2], 3),
    '--cols-xl': evenColumns(clients.length, [4, 5, 6, 3, 7, 2], 4),
  } as CSSProperties

  return (
    <section className={band}>
      <SectionHead>Clients</SectionHead>
      <ul style={columns} className={grid}>
        {clients.map((client) => (
          <li key={client.name} className={cell}>
            {client.logo ? (
              <img src={client.logo} alt={client.name} loading="lazy" className={mark} />
            ) : (
              <span className={name}>{client.name}</span>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}
