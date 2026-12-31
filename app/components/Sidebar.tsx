import { css } from '../../styled-system/css'
import { identity } from '../content/about'
import { BrandLockup } from './BrandLockup'

// The lime strip. On pages that draw their own cobalt bar (data-bar-page) the
// mark's plate drops onto the top of that bar. Elsewhere it is a cobalt block
// at the left of the strip.
const plate = css({
  position: 'absolute',
  left: '0px',
  top: '0px',
  width: 'var(--w)',
  height: 'var(--t)',
  bg: 'accent',
  color: 'accentText',
  'body:has([data-bar-page]) &': {
    top: 'var(--t)',
    width: { base: 'var(--w)', xl: '200px' },
    height: { base: '70px', md: '100px' },
  },
})

const mark = css({
  position: 'absolute',
  left: { base: '27px', md: '76px', xl: '48px' },
  top: { base: '14px', md: '28px', xl: '36px' },
  display: 'block',
})

const nameplate = css({
  position: 'absolute',
  right: { base: '16px', md: '32px', xl: 'auto' },
  left: { xl: 'var(--c0)' },
  top: { base: '60px', md: '84px', xl: '66px' },
  textAlign: { base: 'right', xl: 'left' },
  fontSize: { base: '13px', md: '14px', xl: '15px' },
  lineHeight: { base: '18px', xl: '20px' },
  fontWeight: 'bold',
  color: 'textMuted',
  whiteSpace: 'nowrap',
  'body:has([data-own-name]) &': { display: 'none' },
})

const nav = css({
  position: 'absolute',
  top: { base: '8px', md: '16px', xl: '34px' },
  right: { base: '16px', md: '32px', xl: '48px' },
  display: 'flex',
  gap: { base: '20px', md: '32px', xl: '36px' },
})

const navLink = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  minWidth: '44px',
  height: '44px',
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: { base: '22px', md: '28px', xl: '32px' },
  lineHeight: '1',
  letterSpacing: '-0.015em',
  color: 'text',
  _hover: {
    textDecoration: 'underline',
    textDecorationThickness: '3px',
    textUnderlineOffset: '6px',
  },
})

export function Sidebar() {
  return (
    <header className={css({ position: 'relative', zIndex: 2, height: 'var(--t)' })}>
      <div className={plate}>
        <a href="/" aria-label="Doug March, home" className={mark}>
          <BrandLockup variant="mark-only-md" mode="original" />
        </a>
      </div>
      <div className={nameplate}>
        <div>{identity.name}</div>
        <div>{identity.role}</div>
      </div>
      <nav aria-label="Main" className={nav}>
        <a href="/work" className={navLink}>
          Work
        </a>
        <a href="/about" className={navLink}>
          About
        </a>
      </nav>
    </header>
  )
}
