import type { ReactNode } from 'react'
import { css } from '../../../styled-system/css'

export function Bracketed({ children }: { children: ReactNode }) {
  return (
    <div
      className={css({
        position: 'relative',
        paddingLeft: '22px',
        _before: {
          content: '""',
          position: 'absolute',
          left: '0px',
          top: '6px',
          bottom: '6px',
          width: '8px',
          borderTop: '1.5px solid',
          borderTopColor: 'accent',
          borderBottom: '1.5px solid',
          borderBottomColor: 'accent',
          borderLeft: '1.5px solid',
          borderLeftColor: 'accent',
        },
      })}
    >
      {children}
    </div>
  )
}
