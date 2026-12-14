import type { ReactNode } from 'react'
import { css } from '../../../styled-system/css'

const table = css({
  paddingTop: { base: '20px', sm: '40px', xl: '44px' },
  paddingInline: { base: '12px', sm: '32px', xl: '48px' },
  paddingBottom: { base: '40px', sm: '56px', xl: '60px' },
})

const column = css({
  maxWidth: '960px',
  marginInline: 'auto',
  display: 'flex',
  flexDirection: 'column',
  gap: '26px',
})

export function PageTable({ children }: { children: ReactNode }) {
  return (
    <div className={table}>
      <div className={column}>{children}</div>
    </div>
  )
}
