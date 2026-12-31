import type { ReactNode } from 'react'
import { css } from '../../../styled-system/css'

// The large figure that stands on top of the cobalt bar, inside the strip.
export function BarFigure({ children }: { children: ReactNode }) {
  return (
    <div
      className={css({
        position: 'absolute',
        left: { base: '16px', md: '32px', xl: '42px' },
        bottom: {
          base: 'calc(100% - var(--t) + 4px)',
          xl: 'calc(100% - var(--t) - 7px)',
        },
        fontFamily: 'display',
        fontWeight: 'bold',
        fontSize: { base: '46px', md: '80px', xl: '112px' },
        lineHeight: '1',
        letterSpacing: '-0.02em',
        whiteSpace: 'nowrap',
        color: 'accent',
      })}
    >
      {children}
    </div>
  )
}
