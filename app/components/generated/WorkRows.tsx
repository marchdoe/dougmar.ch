import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'

type Item = (typeof projects)[number]
type Props = { items: Item[]; start: number; external: boolean }

function hrefFor(p: Item, external: boolean): string {
  return external && p.externalUrl ? p.externalUrl : `/work/${p.slug}`
}

export function WorkRows({ items, start, external }: Props) {
  return (
    <div
      className={css({
        display: 'flex',
        flexDirection: 'column',
        borderBottomWidth: '1px',
        borderBottomStyle: 'solid',
        borderBottomColor: 'border',
      })}
    >
      {items.map((p, i) => (
        <a
          key={p.slug}
          href={hrefFor(p, external)}
          className={css({
            display: 'grid',
            gridTemplateColumns: { base: 'minmax(0, 1fr)', lg: 'minmax(0, 1fr) auto' },
            alignItems: 'baseline',
            rowGap: '4px',
            columnGap: '20px',
            paddingBlock: '18px',
            borderTopWidth: '1px',
            borderTopStyle: 'solid',
            borderTopColor: 'border',
            color: 'text',
          })}
        >
          <span
            className={css({
              gridColumn: '1',
              display: 'flex',
              alignItems: 'baseline',
              flexWrap: 'wrap',
              gap: '12px',
              fontFamily: 'display',
              fontWeight: 'bold',
              fontSize: { base: '32px', lg: '52px' },
              lineHeight: '1',
              letterSpacing: 'tight',
              color: 'text',
            })}
          >
            {p.title}
            <span
              className={css({
                fontFamily: 'body',
                fontWeight: 'normal',
                fontSize: 'xs',
                color: 'textMuted',
                letterSpacing: 'wide',
                fontVariantNumeric: 'tabular-nums',
              })}
            >
              {String(start + i).padStart(2, '0')}
            </span>
          </span>
          <span
            className={css({
              gridColumn: '1',
              fontSize: 'xs',
              fontVariant: 'small-caps',
              letterSpacing: 'wide',
              color: 'textMuted',
            })}
          >
            {p.type}
          </span>
          <span
            className={css({
              gridColumn: { base: '1', lg: '2' },
              gridRow: { base: 'auto', lg: '1 / span 2' },
              alignSelf: { base: 'start', lg: 'center' },
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              fontFamily: 'display',
              fontSize: { base: 'base', lg: 'lg' },
              color: 'textMuted',
              fontVariantNumeric: 'tabular-nums',
            })}
          >
            {p.year} <span className={css({ color: 'textMuted' })}>→</span>
          </span>
        </a>
      ))}
    </div>
  )
}
