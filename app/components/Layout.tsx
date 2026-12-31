import type { ReactNode } from 'react'
import { css } from '../../styled-system/css'
import { identity } from '../content/about'
import { Sidebar } from './Sidebar'

// Shared chart geometry: --t is the top of the cobalt bar, --w its width.
// --c0 and --cw are the three project columns that exist from 1280px up.
const shell = css({
  '--t': { base: '104px', md: '136px', xl: '120px' },
  '--w': { base: '112px', md: '216px', xl: '40vw' },
  '--c0': { xl: 'calc(var(--w) + 72px)' },
  '--cw': { xl: 'calc((100vw - var(--w) - 120px) / 3)' },
  position: 'relative',
  minHeight: '100vh',
  bg: 'bg',
  color: 'text',
  fontFamily: 'body',
  fontSize: '16px',
  lineHeight: '1.5',
})

const footer = css({
  bg: 'bg',
  color: 'text',
  paddingTop: { base: '28px', md: '32px', xl: '28px' },
  paddingBottom: { base: '32px', xl: '28px' },
  paddingInline: { base: '16px', md: '32px', xl: '48px' },
  display: { md: 'flex' },
  justifyContent: { md: 'space-between' },
  alignItems: { md: 'center' },
})

const footerLink = css({
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: '44px',
  minWidth: '44px',
  fontSize: '15px',
  fontWeight: 'bold',
  _hover: { textDecoration: 'underline', textUnderlineOffset: '4px' },
})

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className={shell}>
      <Sidebar />
      <main>{children}</main>
      <footer className={footer}>
        <p className={css({ fontSize: '15px', fontWeight: 'bold' })}>
          {identity.name}, Ashburn, Virginia
        </p>
        <div
          className={css({ display: 'flex', flexWrap: 'wrap', rowGap: '4px', columnGap: '28px' })}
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
        </div>
      </footer>
    </div>
  )
}
