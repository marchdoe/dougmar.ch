import type { ReactNode } from 'react'
import { css } from '../../styled-system/css'
import { Sidebar } from './Sidebar'

const shell = css({
  '--rail': { base: '16px', md: '32px', xl: '48px' },
  '--sel': { base: '4px', md: '5px', xl: '6px' },
  minHeight: '100vh',
  bg: 'bg',
  color: 'text',
  fontFamily: 'body',
  fontSize: '16px',
  lineHeight: '1.55',
})

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className={shell}>
      {children}
      <Sidebar />
    </div>
  )
}
