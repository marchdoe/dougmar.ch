import { css, cx } from '../../../styled-system/css'

const nearPucks = [
  { x: 46, y: 68 },
  { x: 82, y: 38 },
  { x: 111, y: 74 },
  { x: 146, y: 44 },
  { x: 176, y: 74 },
]

const farPucks = [
  { x: 48, y: 46 },
  { x: 90, y: 72 },
  { x: 130, y: 40 },
  { x: 172, y: 66 },
]

const net = css({
  position: 'absolute',
  left: '50%',
  width: { base: '128px', xl: '236px' },
  height: 'auto',
  display: 'block',
  zIndex: '1',
})

const nearNet = css({ bottom: '0', transform: 'translateX(-50%)' })
const farNet = css({ top: '0', transform: 'translateX(-50%) scaleY(-1)' })

export function Net({ end }: { end: 'near' | 'far' }) {
  const near = end === 'near'
  const pucks = near ? nearPucks : farPucks
  return (
    <svg
      className={cx(net, near ? nearNet : farNet)}
      viewBox="0 0 220 104"
      role="img"
      aria-label={near ? 'Five pucks in the Red Wings net' : 'Four pucks in the other net'}
    >
      <path
        className={css({ fill: 'bgAlt', stroke: 'accent' })}
        d="M10 110 V52 Q10 6 58 6 H162 Q210 6 210 52 V110"
        strokeWidth="10"
      />
      <g className={css({ fill: 'text' })}>
        {pucks.map((puck) => (
          <circle key={puck.x} cx={puck.x} cy={puck.y} r="14" />
        ))}
      </g>
    </svg>
  )
}
