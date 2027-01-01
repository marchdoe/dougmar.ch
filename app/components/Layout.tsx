import type { ReactNode } from 'react'
import { css } from '../../styled-system/css'
import { Sidebar } from './Sidebar'

const shell = css({
  display: 'flex',
  flexDirection: 'column',
  minHeight: '100vh',
  bg: 'bg',
  color: 'text',
  fontFamily: 'body',
  fontSize: '16px',
  lineHeight: '1.5',
})

const content = css({ flex: '1 0 auto', minWidth: '0' })

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className={shell}>
      <main className={content}>{children}</main>
      <Sidebar />
    </div>
  )
}
