import type { ReactNode } from 'react'
import { css } from '../../../styled-system/css'

export function SectionHead({ children }: { children: ReactNode }) {
  return (
    <h2
      className={css({
        fontFamily: 'display',
        fontWeight: 'bold',
        fontVariationSettings: "'wdth' 118",
        fontSize: '32px',
        lineHeight: '1',
        letterSpacing: '-0.015em',
        color: 'text',
        paddingBottom: '8px',
        borderBottom: '2px solid',
        borderBottomColor: 'borderStrong',
      })}
    >
      {children}
    </h2>
  )
}
