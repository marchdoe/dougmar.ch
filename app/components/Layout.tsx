import type { ReactNode } from 'react'
import { css } from '../../styled-system/css'
import { SiteFooter } from './generated/SiteFooter'
import { Sidebar } from './Sidebar'

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div
      className={css({
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        bg: 'bg',
        color: 'text',
        fontFamily: 'body',
        fontSize: '16px',
        lineHeight: '1.5',
      })}
    >
      <Sidebar />
      <main className={css({ width: '100%', minWidth: '0', flex: '1 0 auto' })}>{children}</main>
      <SiteFooter />
    </div>
  )
}
