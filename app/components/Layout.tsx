import type { ReactNode } from 'react'
import { css } from '../../styled-system/css'
import { identity } from '../content/about'
import { Ice } from './generated/Ice'
import { Sidebar } from './Sidebar'

const footerLink = css({
  minHeight: '44px',
  minWidth: '44px',
  display: 'inline-flex',
  alignItems: 'center',
  fontSize: '16px',
  fontWeight: '600',
  '&:hover': { color: 'fieldInkMuted' },
})

function Footer() {
  return (
    <footer
      className={css({
        color: 'fieldInk',
        display: 'flex',
        flexDirection: { base: 'column', xl: 'row' },
        justifyContent: { base: 'flex-start', xl: 'space-between' },
        alignItems: { base: 'stretch', xl: 'center' },
        gap: '12px',
        paddingTop: '28px',
        paddingBottom: { base: '36px', xl: '28px' },
        paddingInline: { base: '28px', xl: 'max(106px, calc(50vw - 614px))' },
      })}
    >
      <div
        className={css({
          fontSize: { base: '14px', xl: '16px' },
          fontWeight: '600',
          lineHeight: '1.35',
          color: 'fieldInkMuted',
        })}
      >
        {identity.name}, Ashburn, Virginia
      </div>
      <nav
        aria-label="Footer"
        className={css({ display: 'flex', flexWrap: 'wrap', columnGap: '28px' })}
      >
        <a href="/work" className={footerLink}>
          Work
        </a>
        <a href="/about" className={footerLink}>
          About
        </a>
        <a href={`mailto:${identity.email}`} className={footerLink}>
          {identity.email}
        </a>
      </nav>
    </footer>
  )
}

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div
      className={css({
        display: 'flow-root',
        bg: 'field',
        color: 'text',
        fontFamily: 'body',
        fontSize: '16px',
        lineHeight: '1.5',
      })}
    >
      <main>
        <Ice>
          <Sidebar />
          {children}
        </Ice>
      </main>
      <Footer />
    </div>
  )
}
