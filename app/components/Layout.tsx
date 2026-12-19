import type { ReactNode } from 'react'
import { css } from '../../styled-system/css'
import { Sidebar } from './Sidebar'

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div
      className={css({
        bg: 'bg',
        color: 'text',
        fontFamily: 'body',
        fontSize: '16px',
        lineHeight: '1.55',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
      })}
    >
      <main className={css({ flex: '1', minWidth: '0', overflowX: 'clip' })}>{children}</main>
      <Sidebar />
    </div>
  )
}
