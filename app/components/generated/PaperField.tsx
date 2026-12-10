import type { ReactNode } from 'react'
import { css } from '../../../styled-system/css'

export function PaperField({ children }: { children: ReactNode }) {
  return (
    <div
      className={css({
        bg: 'bg',
        paddingTop: '48px',
        paddingInline: '24px',
        paddingBottom: '40px',
        lg: { paddingTop: '56px', paddingInline: '40px', paddingBottom: '48px' },
        xl: { paddingTop: '72px', paddingInline: '5vw', paddingBottom: '56px' },
      })}
    >
      {children}
    </div>
  )
}
