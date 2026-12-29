import { css, cx } from '../../../styled-system/css'
import { placed, spot } from './Word'

// Offset by margin, not padding, so a number's own ground stays clear of the square's edge.
const number = css({
  display: { base: 'none', lg: 'block' },
  zIndex: 4,
  marginTop: '7px',
  marginLeft: '8px',
  fontSize: 'clamp(12px, .95vw, 14px)',
  lineHeight: '1',
  fontWeight: '600',
  pointerEvents: 'none',
})

// Each number carries the same ground as the square it sits on.
const onWings = css({ bg: 'field', color: 'fieldInk' })
const onName = css({ bg: 'text', color: 'surface' })
const onLions = css({ bg: 'accent', color: 'accentText' })
const onLight = css({ color: 'text' })

const numbers = [
  { n: 1, x: 0, y: 0, ground: onWings },
  { n: 2, x: 3, y: 0, ground: onWings },
  { n: 3, x: 7, y: 0, ground: onWings },
  { n: 4, x: 7, y: 2, ground: onLight },
  { n: 5, x: 2, y: 5, ground: onName },
  { n: 6, x: 7, y: 5, ground: onName },
  { n: 7, x: 4, y: 7, ground: onLions },
  { n: 8, x: 13, y: 7, ground: onLions },
  { n: 9, x: 5, y: 9, ground: onLight },
  { n: 10, x: 6, y: 11, ground: onLight },
  { n: 11, x: 11, y: 11, ground: onLight },
  { n: 12, x: 5, y: 16, ground: onLight },
]

export function ClueNumbers() {
  return (
    <>
      {numbers.map(({ n, x, y, ground }) => (
        <span
          key={n}
          aria-hidden="true"
          className={cx(placed, number, ground)}
          style={spot({ mx: 0, my: 0, x, y })}
        >
          {n}
        </span>
      ))}
    </>
  )
}
