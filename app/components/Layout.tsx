import type { ReactNode } from 'react'
import { css } from '../../styled-system/css'
import { Sidebar } from './Sidebar'
import { FooterStrip } from './generated/FooterStrip'

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div
      className={css({
        bg: 'bgAlt',
        color: 'text',
        fontFamily: 'body',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        overflowX: 'clip',
        maxWidth: '100%',
      })}
    >
      <Sidebar />
      <main className={css({ flex: '1', display: 'flex', flexDirection: 'column' })}>
        {children}
      </main>
      <FooterStrip />
    </div>
  )
}
