import type { ReactNode } from 'react'
import { css, cva } from '../../../styled-system/css'
import { BarFigure } from './BarFigure'

const page = css({
  position: 'relative',
  marginTop: 'calc(var(--t) * -1)',
  paddingTop: 'var(--t)',
})

const bar = cva({
  base: {
    position: 'absolute',
    left: '0px',
    top: 'var(--t)',
    bottom: '0px',
    bg: 'accent',
  },
  variants: {
    slim: {
      true: { width: { base: '8px', md: 'var(--w)' } },
      false: { width: 'var(--w)' },
    },
  },
})

const grid = css({
  position: 'relative',
  display: 'grid',
  gridTemplateColumns: 'var(--w) minmax(0, 1fr)',
  gridTemplateRows: 'auto 1fr',
})

// Inner pages keep the home shape: cobalt bar on the left, lime to its right,
// one figure standing on the bar. Children are placed on the two-column grid.
// slim thins the bar to an edge stripe on the phone; the heading cell then
// paints its own full-width piece of the bar.
export function BarPage({
  figure,
  heading,
  slim = false,
  children,
}: {
  figure: ReactNode
  heading: ReactNode
  slim?: boolean
  children: ReactNode
}) {
  return (
    <section className={page} data-bar-page="">
      <div className={bar({ slim })} />
      <BarFigure>{figure}</BarFigure>
      <div className={grid}>
        {heading}
        {children}
      </div>
    </section>
  )
}
