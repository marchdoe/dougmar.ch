import { css } from '../../../styled-system/css'
import type { Project } from './caseFields'
import { Shelf } from './Shelf'

type Client = NonNullable<Project['clients']>[number]

const list = css({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  rowGap: '20px',
  columnGap: '32px',
  listStyle: 'none',
})
const logo = css({ display: 'block', height: '40px', width: 'auto', maxWidth: '180px' })
const name = css({ fontSize: '16px', fontWeight: '700', color: 'text' })

function ClientMark({ client }: { client: Client }) {
  return client.logo ? (
    <img src={client.logo} alt={client.name} loading="lazy" className={logo} />
  ) : (
    <span className={name}>{client.name}</span>
  )
}

export function ClientMarks({ project }: { project: Project }) {
  const clients = project.clients ?? []
  if (clients.length === 0) return null
  return (
    <Shelf label="Clients">
      <ul className={list}>
        {clients.map((c) => (
          <li key={c.name}>
            <ClientMark client={c} />
          </li>
        ))}
      </ul>
    </Shelf>
  )
}
