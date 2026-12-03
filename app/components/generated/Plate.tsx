import type { ReactNode } from 'react'
import { css } from '../../../styled-system/css'

type Props = { label: string; attribution: string; children: ReactNode }

export function Plate({ label, attribution, children }: Props) {
  return (
    <div
      className={css({
        position: 'relative',
        boxSizing: 'border-box',
        width: '100%',
        maxWidth: '1180px',
        marginInline: 'auto',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: 'borderStrong',
        bg: 'surface',
        paddingTop: 'clamp(52px, 8vh, 104px)',
        paddingBottom: 'clamp(44px, 7vh, 88px)',
        paddingInline: { base: '36px', md: 'clamp(40px, 7vw, 96px)' },
        textAlign: 'center',
      })}
    >
      {/* accentAlt in place of accent: accent measured 4.21:1 on surface at 12px */}
      <span
        className={css({
          position: 'absolute',
          top: '16px',
          left: '18px',
          textStyle: '2xs',
          fontWeight: 'bold',
          letterSpacing: 'widest',
          textTransform: 'uppercase',
          color: 'accentAlt',
        })}
      >
        {label}
      </span>
      <div className={css({ position: 'relative', zIndex: 1 })}>{children}</div>
      <div
        className={css({
          position: 'absolute',
          top: '0',
          right: '0',
          height: '100%',
          width: '34px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'none',
        })}
      >
        <span
          className={css({
            writingMode: 'vertical-rl',
            transform: 'rotate(180deg)',
            textStyle: '2xs',
            fontWeight: 'bold',
            letterSpacing: 'widest',
            textTransform: 'uppercase',
            color: 'textFaint',
            whiteSpace: 'nowrap',
          })}
        >
          {attribution}
        </span>
      </div>
    </div>
  )
}
