import type { ReactNode } from 'react'
import { css } from '../../../styled-system/css'

export function SectionLabel({
  children,
  spaced = false,
}: {
  children: ReactNode
  spaced?: boolean
}) {
  return (
    <div
      className={css({
        fontFamily: 'body',
        fontWeight: 'bold',
        fontSize: '12px',
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
        // dark scheme: accent sits under 4.5:1 on bg, accentAlt clears it
        color: { base: 'accent', _dark: 'accentAlt' },
        marginBottom: '18px',
        marginTop: spaced ? '44px' : '0',
      })}
    >
      {children}
    </div>
  )
}
