import type { ReactNode } from 'react'
import { css } from '../../../styled-system/css'

export function SectionHead({ children }: { children: ReactNode }) {
  return (
    <h2
      className={css({
        fontFamily: 'body',
        fontVariant: 'small-caps',
        textTransform: 'lowercase',
        letterSpacing: 'wider',
        fontSize: 'md',
        color: 'textMuted',
        marginBottom: '24px',
        paddingBottom: '10px',
        borderBottomWidth: '1px',
        borderBottomStyle: 'solid',
        borderBottomColor: 'borderStrong',
      })}
    >
      {children}
    </h2>
  )
}
