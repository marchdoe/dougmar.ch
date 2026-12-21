import type { ReactNode } from 'react'
import { css } from '../../../styled-system/css'

const plaque = css({
  bg: 'accent',
  color: 'accentText',
  width: '100%',
  minWidth: '0',
  boxSizing: 'border-box',
  maxWidth: { base: '640px', md: 'none', xl: '840px' },
  marginInline: 'auto',
  padding: { base: '10px', xl: '12px' },
})

const inner = css({
  border: '1px solid',
  borderColor: 'accentAlt',
  minWidth: '0',
  paddingBlock: { base: '22px', xl: '28px' },
  paddingInline: { base: '18px', xl: '30px' },
  display: { base: 'block', xl: 'grid' },
  gridTemplateColumns: { xl: '210px minmax(0, 1fr)' },
  columnGap: { xl: '28px' },
})

const heading = css({
  fontFamily: 'display',
  fontWeight: 'normal',
  fontSize: { base: '28px', xl: '36px' },
  lineHeight: '1.05',
  letterSpacing: '0.02em',
  textTransform: 'uppercase',
  marginBottom: '14px',
})

// Mockup #D6E6F2 on the plaque has no token; accentText is the nearest ink on accent.
const small = css({
  display: 'block',
  fontFamily: 'body',
  fontSize: '12px',
  fontWeight: '600',
  letterSpacing: '0.14em',
  color: 'accentText',
  marginBottom: '6px',
})

const body = css({ minWidth: '0' })

export function Plaque({
  label,
  title,
  children,
}: {
  label: string
  title: string
  children: ReactNode
}) {
  return (
    <section className={plaque} aria-label={label}>
      <div className={inner}>
        <h2 className={heading}>
          <small className={small}>{label}</small>
          {title}
        </h2>
        <div className={body}>{children}</div>
      </div>
    </section>
  )
}
