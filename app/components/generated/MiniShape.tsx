import { css } from '../../../styled-system/css'

const svg = css({
  position: 'absolute',
  inset: '0',
  width: '100%',
  height: '100%',
  display: 'block',
})
const leather = css({ fill: 'field' })
const lace = css({ fill: 'fieldInk' })

const stitches = [126, 138, 150, 162, 172]

export function MiniShape() {
  return (
    <svg className={svg} viewBox="0 0 300 150" aria-hidden="true">
      <path className={leather} d="M0 75 C 54 -18, 246 -18, 300 75 C 246 168, 54 168, 0 75 Z" />
      <rect className={lace} x="122" y="18" width="56" height="5" rx="2.5" />
      {stitches.map((x) => (
        <rect key={x} className={lace} x={x} y="13" width="4" height="15" rx="2" />
      ))}
    </svg>
  )
}
