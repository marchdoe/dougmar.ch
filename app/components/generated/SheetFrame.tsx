import type { ReactNode } from 'react'
import { css } from '../../../styled-system/css'

const frame = css({
  border: '2px solid',
  borderColor: 'borderStrong',
  display: 'grid',
  gridTemplateColumns: {
    base: 'repeat(2, minmax(0, 1fr))',
    md: 'repeat(6, minmax(0, 1fr))',
    xl: 'repeat(12, minmax(0, 1fr))',
  },
  gap: '1px',
  bg: 'borderStrong',
})

export function SheetFrame({ children }: { children: ReactNode }) {
  return <div className={frame}>{children}</div>
}
