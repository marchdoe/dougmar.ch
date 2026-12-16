import type { ReactNode } from 'react'
import { css } from '../../styled-system/css'
import { Sidebar } from './Sidebar'

const shell = css({
  minHeight: '100vh',
  display: 'flex',
  flexDirection: 'column',
  bg: 'bg',
  color: 'text',
  fontFamily: 'body',
})

// The arena beam every banner hangs from.
// Mockup bottom rule #594F4D (ash.600) has no semantic token; borderStrong (ash.500) is nearest.
const beam = css({
  height: { base: '14px', md: '18px' },
  bg: 'border',
  borderBottom: '2px solid',
  borderBottomColor: 'borderStrong',
  flex: 'none',
})

const body = css({ flex: '1', minWidth: '0' })

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className={shell}>
      <div aria-hidden="true" className={beam} />
      <div className={body}>{children}</div>
      <Sidebar />
    </div>
  )
}
