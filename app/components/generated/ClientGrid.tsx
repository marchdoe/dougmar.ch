import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'

type Project = (typeof projects)[number]

export function ClientGrid({ project }: { project: Project }) {
  const clients = project.clients ?? []
  if (clients.length === 0) return null
  return (
    <section className={css({ marginTop: '48px', minWidth: '0' })}>
      <h2
        className={css({
          fontFamily: 'display',
          fontWeight: 'bold',
          fontVariationSettings: "'wdth' 118",
          fontSize: '32px',
          lineHeight: '1',
          color: 'text',
          marginBottom: '16px',
        })}
      >
        Clients
      </h2>
      <ul
        className={css({
          listStyle: 'none',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
          bg: 'surface',
          borderStyle: 'solid',
          borderWidth: '2px',
          borderColor: 'borderStrong',
        })}
      >
        {clients.map((c) => (
          <li
            key={c.name}
            className={css({
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              minHeight: '96px',
              paddingBlock: '3',
              paddingInline: '2',
              fontSize: 'sm',
              fontWeight: 'bold',
              textAlign: 'center',
              color: 'text',
              borderBottom: '1px solid',
              borderBottomColor: 'border',
            })}
          >
            {c.logo ? (
              <img
                src={c.logo}
                alt={c.name}
                loading="lazy"
                className={css({ maxHeight: '40px', width: 'auto', maxWidth: '100%' })}
              />
            ) : (
              c.name
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}
