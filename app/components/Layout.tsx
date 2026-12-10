import { type ReactNode, useSyncExternalStore } from 'react'
import { css } from '../../styled-system/css'
import { Sidebar } from './Sidebar'
import { Ledger } from './generated/Ledger'

function subscribeToNothing() {
  return () => {}
}

function isWorkIndex() {
  return /^\/work\/?$/.test(window.location.pathname)
}

const railGrid = css({
  display: 'block',
  bg: 'bg',
  color: 'text',
  fontFamily: 'body',
  xl: {
    display: 'grid',
    gridTemplateColumns: 'minmax(320px, 34%) 1fr',
    gridTemplateAreas: '"rail index" "footer footer"',
  },
})

const singleColumn = css({ display: 'block', bg: 'bg', color: 'text', fontFamily: 'body' })

export function Layout({ children }: { children: ReactNode }) {
  // /work draws its own masthead and lockup (#561); the night's sidebar stacked on
  // top of it. Read after hydration: production hydrates every page from a shell
  // rendered for `/`, and branching on the real path during hydration throws #418.
  const onWorkIndex = useSyncExternalStore(subscribeToNothing, isWorkIndex, () => false)
  return (
    <div className={onWorkIndex ? singleColumn : railGrid}>
      {onWorkIndex ? null : <Sidebar />}
      <main
        id="work"
        className={css({
          position: 'relative',
          bg: 'bg',
          minWidth: '0',
          xl: { gridArea: 'index' },
        })}
      >
        {children}
      </main>
      <Ledger />
    </div>
  )
}
