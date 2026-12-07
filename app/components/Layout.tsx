import { type ReactNode, useSyncExternalStore } from 'react'
import { css } from '../../styled-system/css'
import { BrandLockup } from './BrandLockup'
import { Sidebar } from './Sidebar'

function subscribeToNothing() {
  return () => {}
}

function isWorkIndex() {
  return /^\/work\/?$/.test(window.location.pathname)
}

export function Layout({ children }: { children: ReactNode }) {
  // /work draws its own masthead and lockup (#561); the corner mark sat on top
  // of it. Read after hydration: production hydrates every page from a shell
  // rendered for `/`, and branching on the real path during hydration throws #418.
  const onWorkIndex = useSyncExternalStore(subscribeToNothing, isWorkIndex, () => false)
  return (
    <div
      className={css({
        position: 'relative',
        bg: 'bg',
        color: 'text',
        fontFamily: 'body',
        minHeight: '100vh',
        overflowX: 'clip',
      })}
    >
      {onWorkIndex ? null : (
        <a
          href="/"
          aria-label="Doug March, home"
          className={css({
            position: 'absolute',
            top: '22px',
            left: { base: 'clamp(20px, 6vw, 112px)', lg: 'clamp(20px, 6vw, 40px)' },
            zIndex: 3,
            display: 'block',
            lineHeight: '0',
          })}
        >
          <BrandLockup variant="mark-only-md" mode="original" />
        </a>
      )}
      <main>{children}</main>
      <Sidebar />
    </div>
  )
}
