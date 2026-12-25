import { css } from '../../../styled-system/css'

const SHAPES = {
  flat: {
    viewBox: '-290 -140 580 280',
    tails: ['rotate(62) scale(.42)', 'rotate(118) scale(.42)'],
    loops: ['rotate(4)', 'rotate(176)'],
    knot: 'scale(1)',
  },
  tied: {
    viewBox: '-320 -330 640 700',
    tails: ['rotate(64) scale(1.02)', 'rotate(116) scale(1.02)'],
    loops: ['rotate(-48) scale(1.05)', 'rotate(-132) scale(1.05)'],
    knot: 'scale(1.35)',
  },
  small: {
    viewBox: '-190 -190 380 380',
    tails: ['rotate(64) scale(.56)', 'rotate(116) scale(.56)'],
    loops: ['rotate(-48) scale(.66)', 'rotate(-132) scale(.66)'],
    knot: 'scale(.84)',
  },
}

const red = css({ fill: 'accent' })
const deepRed = css({ fill: 'accentAlt' })
const edge = css({ fill: 'none', stroke: 'accentText', strokeWidth: '5px' })
const crease = css({ fill: 'none', stroke: 'accentAlt', strokeWidth: '5px' })
const knotFace = css({ fill: 'accent', stroke: 'accentText', strokeWidth: '5px' })

const TAIL = 'M0 -26L300 -46L262 0L300 46L0 26Z'
const LOOP_INNER = 'M92 0C126 -42 176 -62 212 -46C240 -32 240 32 212 46C176 62 126 42 92 0Z'

/* The mockup's tail red has no semantic token. It is the midpoint of accent
   and accentAlt, so accentAlt is laid over accent at half strength. */
function Tail({ transform }: { transform: string }) {
  return (
    <g transform={transform}>
      <path d={TAIL} className={red} />
      <path d={TAIL} className={deepRed} fillOpacity={0.5} />
      <path d="M0 -20L290 -39M0 20L290 39" className={edge} />
    </g>
  )
}

function Loop({ transform }: { transform: string }) {
  return (
    <g transform={transform}>
      <path
        d="M0 0C50 -78 150 -128 226 -92C282 -64 282 64 226 92C150 128 50 78 0 0Z"
        className={red}
      />
      <path d={LOOP_INNER} className={deepRed} />
      <path
        d="M14 -5C62 -72 150 -116 220 -84C270 -58 270 58 220 84C150 116 62 72 14 5"
        className={edge}
      />
      <path d={LOOP_INNER} className={edge} />
    </g>
  )
}

export function Bow({ variant }: { variant: keyof typeof SHAPES }) {
  const shape = SHAPES[variant]
  return (
    <svg
      viewBox={shape.viewBox}
      aria-hidden="true"
      className={css({ display: 'block', width: '100%', height: 'auto' })}
    >
      {shape.tails.map((transform) => (
        <Tail key={transform} transform={transform} />
      ))}
      {shape.loops.map((transform) => (
        <Loop key={transform} transform={transform} />
      ))}
      <g transform={shape.knot}>
        <path
          d="M-46 -38Q0 -52 46 -38Q58 0 46 38Q0 52 -46 38Q-58 0 -46 -38Z"
          className={knotFace}
        />
        <path d="M-18 -32Q-10 0 -18 32M16 -32Q8 0 16 32" className={crease} />
      </g>
    </svg>
  )
}
