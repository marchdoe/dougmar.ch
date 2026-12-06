import type { ReactNode } from 'react'
import { css } from '../../../styled-system/css'

const base = css({
  bg: 'surface',
  borderWidth: '1px',
  borderStyle: 'solid',
  borderColor: 'borderStrong',
  borderRadius: 'sm',
  padding: '24px',
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
})

const tall = css({ gridRow: { base: 'auto', sm: 'span 2' }, justifyContent: 'space-between' })

export const tileSub = css({
  fontFamily: 'body',
  fontSize: 'sm',
  lineHeight: '1.5',
  color: 'textMuted',
  maxWidth: '46ch',
})

type TileProps = { lab: string; fig: string; isTall?: boolean; children: ReactNode }

export function Tile({ lab, fig, isTall, children }: TileProps) {
  return (
    <div className={isTall ? `${base} ${tall}` : base}>
      {/* Small label uses accentAlt: accent sits near 4.2:1 on the light grounds. */}
      <span
        className={css({
          fontFamily: 'display',
          fontSize: '2xs',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          color: 'accentAlt',
        })}
      >
        {lab}
      </span>
      {fig ? (
        <span
          className={css({
            fontFamily: 'display',
            fontWeight: 'bold',
            fontSize: 'clamp(22px, 2.6vw, 34px)',
            fontVariantNumeric: 'tabular-nums',
            lineHeight: '1',
            color: 'accent',
          })}
        >
          {fig}
        </span>
      ) : null}
      {children}
    </div>
  )
}
