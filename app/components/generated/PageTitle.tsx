import type { ReactNode } from 'react'
import { css } from '../../../styled-system/css'
import { Rail } from './Rail'

// The phone size is set so the longest project title fits the 296px column on one line.
export function PageTitle({ children }: { children: ReactNode }) {
  return (
    <Rail>
      <h1
        className={css({
          textStyle: '5xl',
          fontSize: { base: '44px', sm: '64px', md: '5xl' },
          fontFamily: 'display',
          fontWeight: 'normal',
          lineHeight: '1.08',
          paddingBottom: { base: '20px', xl: '32px' },
        })}
      >
        {children}
      </h1>
    </Rail>
  )
}
