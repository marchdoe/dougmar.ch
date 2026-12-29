import type { ReactNode } from 'react'
import { css } from '../../styled-system/css'
import { Sidebar } from './Sidebar'
import { SiteFooter } from './generated/SiteFooter'

// The home page folds its mark and nav into the crossword, so the inner-page
// header steps aside wherever the puzzle is present. CSS only.
const shell = css({
  minHeight: '100vh',
  display: 'flex',
  flexDirection: 'column',
  bg: 'bg',
  color: 'text',
  fontFamily: 'body',
  fontSize: '17px',
  lineHeight: '1.55',
  '& *, & *::before, & *::after': { boxSizing: 'border-box' },
  '& a:focus-visible': { outline: '3px solid', outlineColor: 'accent', outlineOffset: '3px' },
  '&:has([data-puzzle]) [data-inner-shell]': { display: 'none' },
})

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className={shell}>
      <Sidebar />
      <main className={css({ flex: '1 0 auto', width: '100%', minWidth: '0' })}>{children}</main>
      <SiteFooter />
    </div>
  )
}
