import type { ReactNode } from 'react'
import { css } from '../../styled-system/css'
import { identity } from '../content/about'
import { Sidebar } from './Sidebar'

const shell = css({
  bg: 'bg',
  color: 'text',
  fontFamily: 'body',
  minHeight: '100vh',
  display: 'flex',
  flexDirection: 'column',
})

const footer = css({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  rowGap: '4px',
  columnGap: '24px',
  fontSize: '14px',
  color: 'textMuted',
  paddingTop: '24px',
  paddingBottom: { base: '32px', xl: '40px' },
  paddingLeft: { base: '16px', md: '32px', xl: '208px' },
  paddingRight: { base: '16px', md: '32px', xl: '48px' },
})

const footLink = css({
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: '44px',
  minWidth: '44px',
  paddingInline: '2',
  marginInline: '-8px',
  color: 'text',
  fontWeight: 'bold',
  _hover: { textDecoration: 'underline', textUnderlineOffset: '4px' },
})

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className={shell}>
      <Sidebar />
      <div className={css({ flex: '1', minWidth: '0' })}>{children}</div>
      <footer className={footer}>
        <a href={`mailto:${identity.email}`} className={footLink}>
          {identity.email}
        </a>
        <a href="/work" className={footLink}>
          Work
        </a>
        <a href="/about" className={footLink}>
          About
        </a>
        <span>
          {identity.name}, {identity.role}
        </span>
      </footer>
    </div>
  )
}
