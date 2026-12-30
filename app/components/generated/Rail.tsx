import type { ReactNode } from 'react'
import { css } from '../../../styled-system/css'

// The one left edge every inner page hangs from: the home page's role-line edge.
export function Rail({ children }: { children: ReactNode }) {
  return (
    <div
      className={css({
        paddingInline: { base: '20px', sm: '56px', xl: 'clamp(72px, 6.25vw, 90px)' },
      })}
    >
      {children}
    </div>
  )
}
