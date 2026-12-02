import type { ReactNode } from 'react'
import { css } from '../../../styled-system/css'

export function GlowFigure({ children }: { children: ReactNode }) {
  return (
    <div
      className={css({
        fontFamily: 'display',
        textStyle: 'hero',
        fontWeight: 'normal',
        lineHeight: '0.82',
        letterSpacing: '0.02em',
        color: 'transparent',
        WebkitTextStroke: { base: '2px {colors.accentAlt}', lg: '2.5px {colors.accentAlt}' },
        filter:
          'drop-shadow(0 0 10px color-mix(in srgb, {colors.accentAlt} 80%, transparent)) drop-shadow(0 0 30px color-mix(in srgb, {colors.accent} 60%, transparent)) drop-shadow(0 0 64px color-mix(in srgb, {colors.fieldBorder} 50%, transparent))',
        alignSelf: 'stretch',
        textAlign: 'right',
        whiteSpace: 'nowrap',
        paddingBlock: '6',
        paddingInlineStart: '6',
        animation: 'wipe 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
        animationDelay: '160ms',
      })}
    >
      {children}
    </div>
  )
}
