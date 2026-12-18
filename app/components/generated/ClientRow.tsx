import { css, cx } from '../../../styled-system/css'
import type { ticketList } from './order'
import { lbl } from './styles'

type Project = (typeof ticketList)[number]

export function ClientRow({ project }: { project: Project }) {
  const clients = project.clients ?? []
  if (clients.length === 0) return null
  return (
    <section className={css({ paddingTop: '48px' })}>
      <h2 className={cx(lbl, css({ color: 'fieldInkMuted', marginBottom: '16px' }))}>Clients</h2>
      <div
        className={css({
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          rowGap: '16px',
          columnGap: '28px',
          borderTopWidth: '2px',
          borderTopStyle: 'dashed',
          borderTopColor: 'fieldBorder',
          paddingTop: '16px',
        })}
      >
        {clients.map((client) =>
          client.logo ? (
            <img
              key={client.name}
              src={client.logo}
              alt={client.name}
              loading="lazy"
              className={css({ height: '28px', width: 'auto', display: 'block' })}
            />
          ) : (
            <span
              key={client.name}
              className={css({
                fontFamily: 'display',
                fontSize: '20px',
                lineHeight: '1',
                color: 'fieldInk',
              })}
            >
              {client.name}
            </span>
          )
        )}
      </div>
    </section>
  )
}
