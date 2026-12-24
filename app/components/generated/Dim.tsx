import type { ReactNode } from 'react'
import { css } from '../../../styled-system/css'

export function Dim({ children }: { children: ReactNode }) {
  return (
    <div
      className={css({
        position: 'relative',
        height: '22px',
        marginBottom: '6px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        _before: {
          content: '""',
          position: 'absolute',
          left: '0px',
          right: '0px',
          top: '50%',
          borderTop: '1.5px solid',
          borderTopColor: 'accent',
        },
        _after: {
          content: '""',
          position: 'absolute',
          left: '0px',
          right: '0px',
          top: '2px',
          bottom: '2px',
          borderLeft: '1.5px solid',
          borderLeftColor: 'accent',
          borderRight: '1.5px solid',
          borderRightColor: 'accent',
        },
      })}
    >
      <span
        className={css({
          position: 'relative',
          zIndex: 1,
          bg: 'bg',
          paddingInline: '10px',
          whiteSpace: 'nowrap',
          fontFamily: 'display',
          fontSize: '13px',
          lineHeight: '1.3',
          letterSpacing: '0.04em',
          color: 'accent',
        })}
      >
        {children}
      </span>
    </div>
  )
}
