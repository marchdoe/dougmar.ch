import type { ReactNode } from 'react'
import { css } from '../../styled-system/css'
import { identity } from '../content/about'
import { Sidebar } from './Sidebar'

// --ft is one foot of court, --line is the court line. Every court measurement
// in the routes and in the corner strips is drawn from these two.
const shell = css({
  '--ft': { base: '4.4445vw', md: '3.1vw', xl: '2vw' },
  '--line': { base: '3px', md: '4px' },
  '--strip-w': { base: 'calc((100% - 16 * var(--ft)) / 2)', xl: 'calc(3 * var(--ft))' },
  '--strip-h': { base: 'calc(9 * var(--ft))', xl: 'calc(14 * var(--ft))' },
  '--strip-pad': '0px',
  '&:has([data-court=interior])': {
    '--strip-w': {
      base: 'calc((100% - 18 * var(--ft)) / 2)',
      md: 'calc((100% - 18 * var(--ft)) / 2)',
      xl: 'calc(3 * var(--ft))',
    },
    '--strip-h': {
      base: 'calc(9 * var(--ft))',
      md: 'calc(9 * var(--ft))',
      xl: 'calc(11 * var(--ft))',
    },
    '--strip-pad': { base: '8px', md: '0px', xl: '0px' },
  },
  position: 'relative',
  minHeight: '100vh',
  display: 'flex',
  flexDirection: 'column',
  bg: 'bg',
  color: 'text',
  fontFamily: 'body',
  fontSize: '16px',
  lineHeight: '1.5',
})

const foot = css({
  bg: 'field',
  color: 'fieldInk',
  display: 'flex',
  flexDirection: { base: 'column', md: 'row' },
  justifyContent: { md: 'space-between' },
  alignItems: { md: 'center' },
  gap: '8px',
  paddingBlock: { base: '32px', md: '28px' },
  paddingInline: { base: '20px', md: '48px', xl: 'calc(4.3 * var(--ft))' },
})

const footName = css({
  fontFamily: 'display',
  fontWeight: '600',
  fontSize: '20px',
  lineHeight: '1.3',
})

// The home key already carries the role, so the foot repeats it only elsewhere.
const footRole = css({
  color: 'fieldInkMuted',
  fontSize: '16px',
  '[data-shell]:has([data-court=home]) &': { display: 'none' },
})

const footLinks = css({
  display: 'flex',
  flexWrap: 'wrap',
  columnGap: '28px',
  rowGap: '0',
})

const footLink = css({
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: '44px',
  minWidth: '44px',
  fontWeight: '500',
  color: 'fieldInk',
  textUnderlineOffset: '5px',
  _hover: { textDecoration: 'underline' },
})

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div data-shell="court" className={shell}>
      <Sidebar />
      <main className={css({ flex: '1', minWidth: '0' })}>{children}</main>
      <footer className={foot}>
        <div>
          <p className={footName}>Doug March, Ashburn, Virginia</p>
          <p className={footRole}>{identity.role}</p>
        </div>
        <div className={footLinks}>
          <a href={`mailto:${identity.email}`} className={footLink}>
            {identity.email}
          </a>
          <a href="/work" className={footLink}>
            Work
          </a>
          <a href="/about" className={footLink}>
            About
          </a>
        </div>
      </footer>
    </div>
  )
}
