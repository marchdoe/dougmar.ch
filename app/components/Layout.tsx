import type { ReactNode } from 'react'
import { css } from '../../styled-system/css'
import { Sidebar } from './Sidebar'
import { SiteFooter } from './generated/SiteFooter'

// The mockup pins the rail with position: fixed on the right. Here it is a
// sticky column in a row-reverse flex shell, so it never sits on the site rail
// and never lands on a route's text.
export function Layout({ children }: { children: ReactNode }) {
  return (
    <div
      className={css({
        display: 'flex',
        flexDirection: { base: 'column', lg: 'row-reverse' },
        alignItems: { base: 'stretch', lg: 'flex-start' },
        minHeight: '100vh',
        bg: 'bg',
        color: 'text',
        fontFamily: 'body',
      })}
    >
      <Sidebar />
      <div
        className={css({
          flex: '1 1 0%',
          minWidth: '0',
          display: 'flex',
          flexDirection: 'column',
          alignSelf: 'stretch',
        })}
      >
        <main className={css({ flex: '1', minWidth: '0' })}>{children}</main>
        <SiteFooter />
      </div>
    </div>
  )
}
