import type { ReactNode } from 'react'
import { css } from '../../../styled-system/css'

const rafters = css({
  position: 'relative',
  paddingInline: { base: '12px', md: '24px', xl: '48px' },
  paddingBottom: { base: '36px', md: '40px', xl: '48px' },
})

const row = css({
  display: 'flex',
  flexDirection: { base: 'column', md: 'row' },
  alignItems: 'stretch',
  gap: { base: '14px', md: '20px', xl: '28px' },
})

export function Rafters({ children }: { children: ReactNode }) {
  return (
    <header className={rafters}>
      <div className={row}>{children}</div>
    </header>
  )
}
