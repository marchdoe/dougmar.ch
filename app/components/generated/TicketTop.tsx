import type { ReactNode } from 'react'
import { css, cx } from '../../../styled-system/css'
import { BrandLockup } from '../BrandLockup'
import { lbl } from './styles'

export function TicketTop({ children }: { children: ReactNode }) {
  return (
    <div
      className={css({
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        gap: '4',
        color: 'fieldInkMuted',
        gridColumn: { xl: '1 / 3' },
      })}
    >
      <span
        className={cx(
          lbl,
          css({
            display: 'flex',
            flexDirection: 'column',
            gap: '3px',
            paddingTop: '4px',
            minWidth: '0',
          })
        )}
      >
        {children}
      </span>
      <BrandLockup variant="mark-only-md" mode="original" className={css({ flex: 'none' })} />
    </div>
  )
}
