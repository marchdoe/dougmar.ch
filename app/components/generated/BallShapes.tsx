import { css } from '../../../styled-system/css'

const upright = css({
  position: 'absolute',
  inset: '0',
  width: '100%',
  height: '100%',
  display: { base: 'block', xl: 'none' },
})
const side = css({
  position: 'absolute',
  inset: '0',
  width: '100%',
  height: '100%',
  display: { base: 'none', xl: 'block' },
})
const leather = css({ fill: 'field' })
const seam = css({ fill: 'none', stroke: 'fieldBorder' })
const lace = css({ fill: 'fieldInk' })

const uprightStitches = [236, 254, 272, 290, 308, 326, 344, 362]
const sideStitches = [568, 596, 624, 652, 680, 708, 736, 764]

export function BallShapes() {
  return (
    <>
      <svg className={upright} viewBox="0 0 340 600" aria-hidden="true">
        <path
          className={leather}
          d="M170 0 C 381 108, 381 492, 170 600 C -41 492, -41 108, 170 0 Z"
        />
        <path className={seam} strokeWidth="3" d="M190 22 C 330 130, 330 470, 190 578" />
        <rect className={lace} x="286" y="228" width="8" height="144" rx="4" />
        {uprightStitches.map((y) => (
          <rect key={y} className={lace} x="276" y={y} width="28" height="6" rx="3" />
        ))}
      </svg>
      <svg className={side} viewBox="0 0 1344 600" preserveAspectRatio="none" aria-hidden="true">
        <path
          className={leather}
          d="M0 300 C 242 -72, 1102 -72, 1344 300 C 1102 672, 242 672, 0 300 Z"
        />
        <path className={seam} strokeWidth="3" d="M40 268 C 300 20, 1044 20, 1304 268" />
        <rect className={lace} x="560" y="80" width="224" height="9" rx="4.5" />
        {sideStitches.map((x) => (
          <rect key={x} className={lace} x={x} y="70" width="7" height="30" rx="3.5" />
        ))}
      </svg>
    </>
  )
}
