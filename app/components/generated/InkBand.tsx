import type { ReactNode } from 'react'
import { css } from '../../../styled-system/css'
import { AxisCut } from './AxisCut'

const label = css({
  paddingTop: { base: '30px', md: '40px' },
  paddingLeft: { base: '16px', md: '32px', xl: '48px' },
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: { base: '18px', md: '26px', xl: '32px' },
  lineHeight: '1.1',
  letterSpacing: '-0.02em',
})

// The foot of the chart on inner pages: cobalt left, ink right.
export function InkBand({
  title,
  cut = false,
  children,
}: {
  title: string
  cut?: boolean
  children: ReactNode
}) {
  return (
    <section
      className={css({
        position: 'relative',
        display: 'grid',
        gridTemplateColumns: 'var(--w) minmax(0, 1fr)',
      })}
    >
      <div className={css({ bg: 'accent', color: 'accentText', minWidth: '0px' })}>
        <h2 className={label}>{title}</h2>
      </div>
      <div
        className={css({
          minWidth: '0px',
          bg: 'field',
          color: 'fieldInk',
          paddingTop: { base: '28px', md: '40px' },
          paddingBottom: cut ? '152px' : '40px',
          paddingLeft: { base: '18px', md: '28px', xl: '72px' },
          paddingRight: { base: '16px', md: '32px', xl: '48px' },
        })}
      >
        {children}
      </div>
      {cut ? <AxisCut low /> : null}
    </section>
  )
}
