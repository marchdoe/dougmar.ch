import { css } from '../../../styled-system/css'
import type { CaseProject } from './months'
import { SheetRow } from './SheetRow'

const grid = css({
  display: 'grid',
  gridTemplateColumns: {
    base: 'repeat(2, minmax(0, 1fr))',
    md: 'repeat(3, minmax(0, 1fr))',
    xl: 'repeat(4, minmax(0, 1fr))',
  },
  paddingRight: '3px',
  paddingBottom: '3px',
})

// Each cell overlaps its neighbour by one rule, so the grid draws single lines.
const cell = css({
  bg: 'surface',
  color: 'text',
  border: '3px solid',
  borderColor: 'borderStrong',
  marginRight: '-3px',
  marginBottom: '-3px',
  minHeight: '112px',
  padding: '12px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
})

const logo = css({
  display: 'block',
  width: '100%',
  maxWidth: '150px',
  height: '56px',
  objectFit: 'contain',
})

const name = css({
  fontFamily: 'display',
  textTransform: 'uppercase',
  textAlign: 'center',
  fontSize: '24px',
  lineHeight: '1.05',
})

export function ClientGrid({ project }: { project: CaseProject }) {
  const clients = project.clients ?? []
  if (clients.length === 0) return null
  return (
    <SheetRow head="Clients">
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
    </SheetRow>
  )
}
