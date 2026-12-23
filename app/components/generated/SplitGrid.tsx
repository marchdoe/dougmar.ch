import type { ReactNode } from 'react'
import { css } from '../../../styled-system/css'

export function SplitGrid({ main, aside }: { main: ReactNode; aside: ReactNode }) {
  return (
    <div
      className={css({
        display: 'grid',
        gridTemplateColumns: { base: '1fr', xl: 'repeat(12, 1fr)' },
        paddingBottom: '7',
      })}
    >
      <div
        className={css({
          gridColumn: { xl: '1 / span 8' },
          paddingRight: { base: '0', xl: '36px' },
          borderRightWidth: { base: '0', xl: '1px' },
          borderRightStyle: 'solid',
          borderRightColor: 'borderStrong',
          minWidth: '0',
        })}
      >
        {main}
      </div>
      <div
        className={css({
          gridColumn: { xl: '9 / span 4' },
          paddingLeft: { base: '0', xl: '36px' },
          paddingTop: { base: '6', xl: '6' },
          minWidth: '0',
        })}
      >
        {aside}
      </div>
    </div>
  )
}
