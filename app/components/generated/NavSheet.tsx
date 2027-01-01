import { css } from '../../../styled-system/css'
import { BrandLockup } from '../BrandLockup'

const sheet = css({
  bg: 'accent',
  color: 'accentText',
  minWidth: '0',
  display: 'flex',
  flexDirection: { base: 'row', md: 'column' },
  justifyContent: 'space-between',
  alignItems: { base: 'center', md: 'stretch' },
  gap: '24px',
  paddingTop: { base: '14px', md: '28px', xl: '32px' },
  paddingBottom: { base: '14px', md: '22px' },
  paddingInline: { base: '16px', md: '28px', xl: '32px' },
})

const nav = css({
  display: 'flex',
  flexDirection: { base: 'row', md: 'column' },
  gap: { base: '24px', md: '0px' },
})

const link = css({
  display: 'block',
  minWidth: '44px',
  fontFamily: 'display',
  textTransform: 'uppercase',
  fontSize: { base: '40px', md: '56px', xl: 'min(112px, calc(8.4vw - 9px))' },
  height: { base: '44px', md: '52px', xl: '92px' },
  lineHeight: { base: '46px', md: '56px', xl: '100px' },
  _hover: { textDecoration: 'underline', textDecorationThickness: '4px' },
})

export function NavSheet() {
  return (
    <div className={sheet}>
      <a href="/" aria-label="Home" className={css({ display: 'block', lineHeight: '1' })}>
        <BrandLockup variant="mark-only-md" mode="original" />
      </a>
      <nav aria-label="Main" className={nav}>
        <a href="/work" className={link}>
          Work
        </a>
        <a href="/about" className={link}>
          About
        </a>
      </nav>
    </div>
  )
}
