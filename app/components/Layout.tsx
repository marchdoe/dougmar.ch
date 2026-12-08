import { type ReactNode, useSyncExternalStore } from 'react'
import { css } from '../../styled-system/css'
import { ShellFooter } from './generated/ShellFooter'
import { Sidebar } from './Sidebar'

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
        bg: 'bg',
        color: 'text',
        fontFamily: 'body',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        overflowX: 'clip',
      })}
    >
      {onWorkIndex ? null : <Sidebar />}
      <main className={css({ flex: '1', display: 'flex', flexDirection: 'column' })}>
        {children}
      </main>
      <ShellFooter />
    </div>
  )
}
