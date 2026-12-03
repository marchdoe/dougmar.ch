import type { ReactNode } from 'react'
import { css } from '../../../styled-system/css'

export function LedgerRow({ k, children }: { k: string; children: ReactNode }) {
  return (
    <div
      className={css({
        display: 'flex',
        alignItems: 'baseline',
        gap: '14px',
        paddingBlock: '14px',
        borderBottomWidth: '1px',
        borderBottomStyle: 'solid',
        borderBottomColor: 'border',
        textStyle: 'sm',
        lineHeight: 'normal',
      })}
    >
      <span
        className={css({
          flex: '0 0 auto',
          width: { base: '120px', md: '150px' },
          textStyle: '2xs',
          fontWeight: 'bold',
          letterSpacing: 'wider',
          textTransform: 'uppercase',
          color: 'textFaint',
        })}
      >
        {k}
      </span>
      <span className={css({ color: 'textMuted', minWidth: '0' })}>{children}</span>
    </div>
  )
}
