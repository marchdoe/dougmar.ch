import type { ReactNode } from 'react'
import { css } from '../../../styled-system/css'

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <div
      className={css({
        fontFamily: 'body',
        fontSize: '12px',
        fontWeight: 'bold',
        textTransform: 'uppercase',
        letterSpacing: '0.14em',
        color: 'accent',
        marginTop: '44px',
        marginBottom: '14px',
      })}
    >
      {children}
    </div>
  )
}
