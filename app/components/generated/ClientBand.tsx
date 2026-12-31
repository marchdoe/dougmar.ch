import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'
import { InkBand } from './InkBand'

type Clients = NonNullable<(typeof projects)[number]['clients']>

const list = css({
  listStyle: 'none',
  marginTop: '0px',
  marginBottom: '0px',
  paddingLeft: '0px',
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  columnGap: { base: '24px', md: '40px' },
  rowGap: { base: '24px', md: '32px' },
})

// Marks are flattened to white so every one of them reads on ink.
const logo = css({
  display: 'block',
  width: { base: '92px', md: '120px' },
  height: { base: '36px', md: '44px' },
  objectFit: 'contain',
  objectPosition: 'left center',
  filter: 'brightness(0) invert(1)',
})

const name = css({
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: { base: '18px', md: '24px' },
  lineHeight: { base: '25px', md: '32px' },
  color: 'fieldInk',
})

// The mark at Zeldman's place in the list is an opaque tile, which flattens to
// a blank white square. That entry and the ones either side are set as names.
function isSetAsName(clients: Clients, index: number) {
  return clients
    .slice(Math.max(0, index - 1), index + 2)
    .some((client) => client.name.includes('Zeldman'))
}

export function ClientBand({ clients }: { clients: Clients }) {
  if (clients.length === 0) return null
  return (
    <InkBand title="Clients">
      <ul className={list}>
        {clients.map((client, index) => (
          <li key={client.name}>
            {client.logo && !isSetAsName(clients, index) ? (
              <img src={client.logo} alt={client.name} loading="lazy" className={logo} />
            ) : (
              <span className={name}>{client.name}</span>
            )}
          </li>
        ))}
      </ul>
    </InkBand>
  )
}
