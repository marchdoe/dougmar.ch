import { css } from '../../../styled-system/css'

const ROW =
  'M4 0l7.5 21h-3l6.3 19h-21.6l6.3-19h-3zM22 -6l10 28h-4l8.5 26h-29l8.5-26h-4zM44 2l6 17h-2.4l5 15h-17.2l5-15h-2.4zM60 -3l7.5 21h-3l6.3 19h-21.6l6.3-19h-3zM82 -9l10 28h-4l8.5 26h-29l8.5-26h-4zM103 0l7.5 21h-3l6.3 19h-21.6l6.3-19h-3zM119 4l6 17h-2.4l5 15h-17.2l5-15h-2.4zM138 -7l10 28h-4l8.5 26h-29l8.5-26h-4zM160 -1l7.5 21h-3l6.3 19h-21.6l6.3-19h-3zM179 -5l7.5 21h-3l6.3 19h-21.6l6.3-19h-3zM195 3l6 17h-2.4l5 15h-17.2l5-15h-2.4z'

const CLUMP =
  'M20 8l7.5 21h-3l6.3 19h-21.6l6.3-19h-3zM62 0l10 28h-4l8.5 26h-29l8.5-26h-4zM98 22l6 17h-2.4l5 15h-17.2l5-15h-2.4zM150 4l7.5 21h-3l6.3 19h-21.6l6.3-19h-3zM186 26l10 28h-4l8.5 26h-29l8.5-26h-4zM40 58l10 28h-4l8.5 26h-29l8.5-26h-4zM84 72l7.5 21h-3l6.3 19h-21.6l6.3-19h-3zM126 54l10 28h-4l8.5 26h-29l8.5-26h-4zM162 78l6 17h-2.4l5 15h-17.2l5-15h-2.4zM4 84l6 17h-2.4l5 15h-17.2l5-15h-2.4z'

const forest = css({ fill: 'surface' })
// The mockup's second plum has no semantic token. bgAlt at half strength over
// surface lands on the same value.
const understory = css({ fill: 'bgAlt', opacity: 0.5 })

export function TreeDefs() {
  return (
    <svg aria-hidden="true" className={css({ position: 'absolute', width: '0px', height: '0px' })}>
      <defs>
        <path id="row" d={ROW} />
        <path id="clump" d={CLUMP} />
        <g id="field">
          <use href="#clump" />
          <use href="#clump" x="214" y="34" />
          <use href="#clump" x="-6" y="140" />
          <use href="#clump" x="206" y="168" />
        </g>
      </defs>
    </svg>
  )
}

type TreeSetProps = {
  shape: 'row' | 'clump' | 'field'
  at: string[]
  tone?: 'forest' | 'understory'
}

export function TreeSet({ shape, at, tone = 'forest' }: TreeSetProps) {
  return (
    <g className={tone === 'forest' ? forest : understory}>
      {at.map((transform) => (
        <use key={transform} href={`#${shape}`} transform={transform} />
      ))}
    </g>
  )
}

const lineAt = Array.from({ length: 14 }, (_, i) => `translate(${i * 200} 12)`)

export function Treeline() {
  return (
    <svg aria-hidden="true" className={css({ display: 'block', width: '100%', height: '64px' })}>
      <TreeSet shape="row" at={lineAt} />
      <rect x="0" y="48" width="100%" height="17" className={forest} />
    </svg>
  )
}
