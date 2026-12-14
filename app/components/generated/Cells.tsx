import type { ReactNode } from 'react'
import { css } from '../../../styled-system/css'

// The wide grid opens one column at 360 so a long value such as a degree concentration
// wraps inside its own cell instead of being cut. It widens to four only at lg.
const grids = {
  totals: css({
    display: 'grid',
    gridTemplateColumns: { base: 'repeat(3, 1fr)', sm: 'repeat(5, 1fr)' },
    margin: '0',
    borderTop: '1px solid',
    borderTopColor: 'border',
    borderLeft: '1px solid',
    borderLeftColor: 'border',
  }),
  wide: css({
    display: 'grid',
    gridTemplateColumns: {
      base: 'minmax(0, 1fr)',
      sm: 'repeat(2, minmax(0, 1fr))',
      md: 'repeat(3, minmax(0, 1fr))',
      lg: 'repeat(4, minmax(0, 1fr))',
    },
    margin: '0',
    borderTop: '1px solid',
    borderTopColor: 'border',
    borderLeft: '1px solid',
    borderLeftColor: 'border',
  }),
}

const tones = {
  plain: css({
    minWidth: '0',
    paddingTop: '8px',
    paddingInline: '10px',
    paddingBottom: '9px',
    borderRight: '1px solid',
    borderRightColor: 'border',
    borderBottom: '1px solid',
    borderBottomColor: 'border',
  }),
  total: css({
    minWidth: '0',
    paddingTop: '8px',
    paddingInline: '10px',
    paddingBottom: '9px',
    bg: 'accent',
    borderRight: '1px solid',
    borderRightColor: 'accent',
    borderBottom: '1px solid',
    borderBottomColor: 'accent',
    gridColumn: { base: 'span 2', sm: 'auto' },
    '& dt, & dd': { color: 'accentText' },
  }),
  full: css({
    minWidth: '0',
    paddingTop: '8px',
    paddingInline: '10px',
    paddingBottom: '9px',
    gridColumn: '1 / -1',
    borderRight: '1px solid',
    borderRightColor: 'border',
    borderBottom: '1px solid',
    borderBottomColor: 'border',
  }),
}

const sizes = {
  figure: css({
    margin: '0',
    marginTop: '2px',
    fontFamily: 'display',
    fontWeight: 'bold',
    fontSize: { base: '28px', xl: '32px' },
    lineHeight: '1',
    fontVariantNumeric: 'tabular-nums',
    color: 'text',
  }),
  name: css({
    margin: '0',
    marginTop: '4px',
    fontFamily: 'display',
    fontWeight: 'bold',
    fontSize: '18px',
    lineHeight: '1.2',
    color: 'text',
  }),
  prose: css({
    margin: '0',
    marginTop: '4px',
    fontSize: 'sm',
    lineHeight: '1.5',
    color: 'text',
    maxWidth: '60ch',
  }),
}

const dt = css({ fontSize: '2xs', fontWeight: 'bold', color: 'textFaint', lineHeight: '1.3' })

const tag = css({
  minWidth: '0',
  paddingTop: '10px',
  paddingInline: '10px',
  paddingBottom: '11px',
  borderRight: '1px solid',
  borderRightColor: 'border',
  borderBottom: '1px solid',
  borderBottomColor: 'border',
  fontSize: '2xs',
  fontWeight: 'bold',
  lineHeight: '1.35',
  color: 'text',
})

export function CellGrid({ layout, children }: { layout: 'totals' | 'wide'; children: ReactNode }) {
  return <dl className={grids[layout]}>{children}</dl>
}

type CellProps = {
  label: string
  tone: 'plain' | 'total' | 'full'
  size: 'figure' | 'name' | 'prose'
  children: ReactNode
}

export function Cell({ label, tone, size, children }: CellProps) {
  return (
    <div className={tones[tone]}>
      <dt className={dt}>{label}</dt>
      <dd className={sizes[size]}>{children}</dd>
    </div>
  )
}

export function TagGrid({ items }: { items: string[] }) {
  return (
    <div className={grids.wide}>
      {items.map((item) => (
        <div key={item} className={tag}>
          {item}
        </div>
      ))}
    </div>
  )
}
