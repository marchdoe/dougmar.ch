import { css } from '../../../styled-system/css'
import { SectionLabel } from './SectionLabel'

type Row = { key: string; title: string; type: string; year: number; href: string }

// The mockup's hover mark #0E9B74 has no semantic token; accentAlt is the nearest.
const rowClass = css({
  display: 'flex',
  alignItems: 'baseline',
  justifyContent: 'space-between',
  gap: '16px',
  flexWrap: 'wrap',
  borderTopWidth: '1px',
  borderTopStyle: 'solid',
  borderTopColor: 'border',
  paddingBlock: '18px',
  _hover: {
    borderLeftWidth: '3px',
    borderLeftStyle: 'solid',
    borderLeftColor: 'accentAlt',
    paddingLeft: '14px',
  },
})

export function CatalogSection({ label, rows }: { label: string; rows: Row[] }) {
  return (
    <section>
      <SectionLabel>{label}</SectionLabel>
      {rows.map((row) => (
        <a key={row.key} href={row.href} className={`group ${rowClass}`}>
          <span
            className={css({
              fontFamily: 'display',
              fontWeight: 'normal',
              textTransform: 'uppercase',
              letterSpacing: '0.005em',
              fontSize: 'clamp(48px, 11vw, 96px)',
              lineHeight: '0.84',
              color: 'text',
              transition: 'color 0.18s ease',
              _groupHover: { color: 'accent' },
            })}
          >
            {row.title}
          </span>
          <span
            className={css({
              display: 'flex',
              alignItems: 'baseline',
              gap: '18px',
              flex: '0 0 auto',
              fontFamily: 'body',
            })}
          >
            <span
              className={css({
                fontSize: '14px',
                color: 'textMuted',
                textTransform: 'lowercase',
                letterSpacing: '0.02em',
              })}
            >
              {row.type}
            </span>
            <span
              className={css({
                fontSize: '17px',
                color: 'text',
                fontVariantNumeric: 'tabular-nums',
                minWidth: '3.4ch',
                textAlign: 'right',
              })}
            >
              {row.year}
            </span>
          </span>
        </a>
      ))}
    </section>
  )
}
