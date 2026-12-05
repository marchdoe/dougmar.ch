import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'

type Project = (typeof projects)[number]

type Props = { items: Project[]; start: number; external: boolean }

export function WorkList({ items, start, external }: Props) {
  return (
    <div>
      {items.map((p, i) => (
        <a
          key={p.slug}
          href={external && p.externalUrl ? p.externalUrl : `/work/${p.slug}`}
          className={css({
            display: 'grid',
            gridTemplateColumns: { base: '40px minmax(0, 1fr)', md: '40px minmax(0, 1fr) auto' },
            alignItems: 'baseline',
            columnGap: '14px',
            rowGap: '4px',
            paddingBlock: '18px',
            borderTopWidth: '1px',
            borderTopStyle: 'solid',
            borderTopColor: 'border',
            minHeight: '44px',
            _last: {
              borderBottomWidth: '1px',
              borderBottomStyle: 'solid',
              borderBottomColor: 'border',
            },
          })}
        >
          <span
            className={css({
              fontFamily: 'display',
              fontWeight: 'bold',
              fontSize: '14px',
              color: 'textFaint',
            })}
          >
            {String(start + i + 1).padStart(2, '0')}
          </span>
          <span
            className={css({
              fontFamily: 'display',
              fontWeight: 'bold',
              fontSize: 'clamp(20px, 5.5vw, 30px)',
              textTransform: 'uppercase',
              letterSpacing: '0.01em',
              minWidth: '0',
            })}
          >
            {p.title}
          </span>
          <span
            className={css({
              gridColumn: { base: '2', md: '3' },
              fontSize: '12px',
              fontWeight: 'bold',
              letterSpacing: '0.09em',
              textTransform: 'uppercase',
              color: 'textMuted',
              textAlign: { base: 'left', md: 'right' },
            })}
          >
            {p.type} · {p.year}
          </span>
        </a>
      ))}
    </div>
  )
}
