import { css } from '../../../styled-system/css'
import { Gates } from './Gates'
import { ticketList } from './order'
import { TornEdge } from './TornEdge'

export function ProjectGates({ index }: { index: number }) {
  const n = ticketList.length
  const around = [ticketList[(index - 1 + n) % n], ticketList[(index + 1) % n]]
  const items = around.flatMap((p, k) =>
    p
      ? [
          {
            href: `/work/${p.slug}`,
            label: k === 0 ? 'Gate A, previous' : 'Gate B, next',
            name: p.title,
          },
        ]
      : []
  )
  return (
    <div>
      <div
        className={css({
          bg: 'field',
          color: 'fieldInk',
          borderTopWidth: '2px',
          borderTopStyle: 'dashed',
          borderTopColor: 'fieldBorder',
          paddingTop: '24px',
          paddingBottom: '16px',
          paddingInline: { base: '20px', md: '40px', xl: '56px' },
        })}
      >
        <Gates items={items} className={css({ maxWidth: { md: '640px' } })} />
      </div>
      <TornEdge />
    </div>
  )
}
