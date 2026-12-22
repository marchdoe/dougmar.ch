import { css } from '../../styled-system/css'
import { BrandLockup } from './BrandLockup'

const header = css({
  display: 'flex',
  alignItems: 'flex-start',
  justifyContent: { base: 'space-between', xl: 'flex-end' },
  gap: '12px',
  paddingTop: { base: '20px', md: '32px', xl: '24px' },
  paddingBottom: { base: '0', xl: '8px' },
  paddingInline: { base: '16px', md: '32px', xl: '48px' },
})

const label = css({
  display: { base: 'block', xl: 'none' },
  paddingTop: '6px',
  fontSize: '13px',
  lineHeight: '1.35',
  fontWeight: 'bold',
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  color: 'textMuted',
})

const navBtn = css({
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: '44px',
  paddingInline: '16px',
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: '20px',
  color: 'text',
  border: '1px solid',
  borderColor: 'border',
  _hover: { bg: 'accent', color: 'accentText', borderColor: 'accent', textDecoration: 'none' },
})

const navBtnFilled = css({
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: '44px',
  paddingInline: '16px',
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: '20px',
  bg: 'text',
  color: 'bgAlt',
  border: '1px solid',
  borderColor: 'text',
  _hover: { bg: 'accent', color: 'accentText', borderColor: 'accent', textDecoration: 'none' },
})

export function Sidebar() {
  return (
    <header className={header}>
      <div className={label}>
        <b className={css({ display: 'block', color: 'text' })}>Depth chart</b>
        Tue 22 Dec 2026
      </div>
      <div className={css({ display: 'flex', alignItems: 'center', gap: '24px' })}>
        <nav
          aria-label="Primary desktop"
          className={css({ display: { base: 'none', xl: 'flex' }, gap: '8px' })}
        >
          <a href="/work" className={navBtn}>
            Work
          </a>
          <a href="/about" className={navBtnFilled}>
            About
          </a>
        </nav>
        <a
          href="/"
          aria-label="Home"
          className={css({
            display: 'inline-flex',
            alignItems: 'center',
            minHeight: '44px',
            minWidth: '44px',
          })}
        >
          <BrandLockup variant="mark-only-md" mode="original" />
        </a>
      </div>
    </header>
  )
}
