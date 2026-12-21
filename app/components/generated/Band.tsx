import type { ReactNode } from 'react'
import { css } from '../../../styled-system/css'

const wrap = css({
  paddingTop: { base: '64px', md: '80px', xl: '112px' },
  paddingBottom: { base: '56px', md: '64px', xl: '80px' },
  paddingInline: { base: '12px', md: '32px', xl: '48px' },
})

const head = css({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'baseline',
  justifyContent: 'space-between',
  rowGap: '6px',
  columnGap: '24px',
  paddingInline: '4px',
  paddingBottom: '18px',
  borderBottom: '3px solid',
  borderBottomColor: 'borderStrong',
})

const heading = css({
  fontFamily: 'display',
  fontWeight: 'normal',
  fontSize: 'clamp(56px, calc(44px + 3.4vw), 96px)',
  lineHeight: '0.95',
  letterSpacing: '0.01em',
  textTransform: 'uppercase',
})

const noteCls = css({
  fontSize: '14px',
  fontWeight: '600',
  letterSpacing: '0.09em',
  textTransform: 'uppercase',
  color: 'textMuted',
})

export function Band({
  id,
  title,
  note,
  children,
}: {
  id: string
  title: string
  note: string
  children: ReactNode
}) {
  return (
    <section aria-labelledby={id} className={wrap}>
      <div className={head}>
        <h2 id={id} className={heading}>
          {title}
        </h2>
        <p className={noteCls}>{note}</p>
      </div>
      {children}
    </section>
  )
}
