import type { CSSProperties } from 'react'
import { css, cx } from '../../../styled-system/css'
import { type Tone, tileHover, tiles, wordType } from './Tiles'

// Column and row on the 8-column phone grid (mx, my) and the 16-column wide grid (x, y).
export type Place = { mx: number; my: number; x: number; y: number }

export type Flow = 'across' | 'down' | 'downWide' | 'downPhone'

export const placed = css({
  position: 'absolute',
  left: { base: 'calc(var(--c) * var(--mx))', sm: 'calc(var(--c) * var(--x))' },
  top: { base: 'calc(var(--c) * var(--my))', sm: 'calc(var(--c) * var(--y))' },
})

export function spot(at: Place) {
  return { '--mx': at.mx, '--my': at.my, '--x': at.x, '--y': at.y } as CSSProperties
}

const flows: Record<Flow, string> = {
  across: css({ flexDirection: 'row' }),
  down: css({ flexDirection: 'column' }),
  downWide: css({ flexDirection: { base: 'row', sm: 'column' } }),
  downPhone: css({ flexDirection: { base: 'column', sm: 'row' } }),
}

const layers: Record<Tone, string> = {
  plain: css({ zIndex: 1 }),
  nav: css({ zIndex: 2 }),
  name: css({
    zIndex: 3,
    animation: 'settle 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
    animationDelay: '0ms',
  }),
  lions: css({ zIndex: 3 }),
  wings: css({ zIndex: 3 }),
}

type WordProps = {
  text: string
  at: Place
  tone?: Tone
  flow?: Flow
  href?: string
  label?: string
}

export function Word({ text, at, tone = 'plain', flow = 'across', href, label }: WordProps) {
  const className = cx(wordType, placed, flows[flow], layers[tone])
  if (href) {
    return (
      <a href={href} aria-label={label} className={cx(className, tileHover)} style={spot(at)}>
        {tiles(text, tone)}
      </a>
    )
  }
  return (
    <span className={className} style={spot(at)}>
      {tiles(text, tone)}
    </span>
  )
}
