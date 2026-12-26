import { css } from '../../../styled-system/css'

// UNRESOLVED: the spec asks for a solid trail green circle and a solid trail
// blue square. Both colours exist in the preset only as palette steps (green 600
// and blue 600). No semantic token points at either, and the token gate rejects
// palette steps and raw values here, so this file cannot paint them. The fix is
// in elements/preset.ts: point a semantic token at each, then swap the two fills
// below. Until then the circle takes fieldInkMuted, and the square takes
// accentAlt, the only blue in the set, with a fieldInk edge so it holds on snow.
// Shape still carries the meaning.
const circle = {
  viewBox: '0 0 24 24',
  d: 'M12 1a11 11 0 1 1 0 22a11 11 0 1 1 0-22z',
  paint: css({ fill: 'fieldInkMuted' }),
}

const signs: Record<string, typeof circle> = {
  Experiment: circle,
  AI: {
    viewBox: '0 0 24 24',
    d: 'M2 2h20v20h-20z',
    paint: css({ fill: 'accentAlt', stroke: 'fieldInk', strokeWidth: '3px' }),
  },
  SaaS: {
    viewBox: '0 0 24 24',
    d: 'M12 0L24 12L12 24L0 12z',
    paint: css({ fill: 'fieldInk' }),
  },
  Founder: {
    viewBox: '0 0 46 24',
    d: 'M12 0L24 12L12 24L0 12zM34 0L46 12L34 24L22 12z',
    paint: css({ fill: 'fieldInk' }),
  },
}

export function TrailSymbol({ type, className }: { type: string; className: string }) {
  const sign = signs[type] ?? circle
  return (
    <svg className={className} viewBox={sign.viewBox} aria-hidden="true">
      <path className={sign.paint} d={sign.d} />
    </svg>
  )
}
