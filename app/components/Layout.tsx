import { type ReactNode, useSyncExternalStore } from 'react'
import { css } from '../../styled-system/css'
import { Sidebar } from './Sidebar'
import { SiteFooter } from './generated/SiteFooter'

function subscribeToNothing() {
  return () => {}
}

function isWorkIndex() {
  return /^\/work\/?$/.test(window.location.pathname)
}

export function Layout({ children }: { children: ReactNode }) {
  // /work draws its own masthead and lockup (#561); the night's header stacked on
  // top of it. Read after hydration: production hydrates every page from a shell
  // rendered for `/`, and branching on the real path during hydration throws #418.
  const onWorkIndex = useSyncExternalStore(subscribeToNothing, isWorkIndex, () => false)
  return (
    <div
      className={css({
        minHeight: '100vh',
        bg: 'bg',
        color: 'text',
        fontFamily: 'body',
        display: 'flex',
        flexDirection: 'column',
      })}
    >
      {onWorkIndex ? null : <Sidebar />}
      <div className={css({ flex: '1', minWidth: '0' })}>{children}</div>
      <SiteFooter />
    </div>
  )
}
