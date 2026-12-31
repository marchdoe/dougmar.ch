import type { CSSProperties } from 'react'
import { css, cva } from '../../../styled-system/css'

// One step on the scale is one point and one year: 115 to 97, 2026 to 2008.
const STEPS = Array.from({ length: 19 }, (_, n) => ({
  n,
  points: 115 - n,
  year: 2026 - n,
  first: n === 0,
  last: n === 18,
}))

const step = cva({
  base: {
    position: 'absolute',
    left: '0px',
    top: 'calc(var(--n) * var(--u))',
    _before: {
      content: '""',
      position: 'absolute',
      left: { base: '0px', xl: '-8px' },
      top: '0px',
      width: { base: '8px', xl: '16px' },
      height: '2px',
      bg: { base: 'accent', xl: 'text' },
    },
  },
  variants: {
    last: {
      true: { _before: { display: 'none' } },
      false: {},
    },
  },
})

const label = cva({
  base: {
    display: { base: 'none', xl: 'block' },
    position: 'absolute',
    fontWeight: 'bold',
    fontSize: '13px',
    lineHeight: '18px',
    fontVariantNumeric: 'tabular-nums',
  },
  variants: {
    kind: {
      points: { right: '16px', color: 'accentText' },
      year: { left: '16px', color: 'text' },
      inkYear: { left: '16px', color: 'fieldInk' },
    },
    edge: {
      true: { top: '5px' },
      false: { top: '-8px' },
    },
  },
})

export function ChartScale() {
  return (
    <div
      aria-hidden="true"
      className={css({ position: 'absolute', left: 'var(--w)', top: 'var(--t)', width: '0px' })}
    >
      {STEPS.map(({ n, points, year, first, last }) => (
        <div key={year} style={{ '--n': n } as CSSProperties} className={step({ last })}>
          <span className={label({ kind: 'points', edge: first || last })}>{points}</span>
          <span className={label({ kind: last ? 'inkYear' : 'year', edge: first || last })}>
            {year}
          </span>
        </div>
      ))}
    </div>
  )
}
