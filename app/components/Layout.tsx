import type { ReactNode } from 'react'
import { css } from '../../styled-system/css'
import { Sidebar } from './Sidebar'

const shell = css({
  bg: 'bg',
  color: 'text',
  fontFamily: 'body',
  fontSize: '16px',
  lineHeight: '1.55',
  minHeight: '100vh',
  display: 'flex',
  flexDirection: 'column',
})

const main = css({ flex: '1', minWidth: '0' })

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className={shell}>
      <main className={main}>{children}</main>
      <Sidebar />
    </div>
  )
}
