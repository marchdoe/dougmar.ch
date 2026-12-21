import { css } from '../../../styled-system/css'

const nav = css({
  display: 'flex',
  gap: { base: '18px', xl: '6px' },
  marginTop: { base: '14px', xl: '0' },
  position: { xl: 'absolute' },
  right: { xl: '6.6%' },
  top: { xl: '50%' },
  transform: { xl: 'translateY(-50%)' },
  flexDirection: { xl: 'column' },
  alignItems: { xl: 'flex-start' },
})

const link = css({
  display: 'inline-block',
  fontFamily: 'display',
  fontSize: { base: '24px', xl: '28px' },
  lineHeight: '44px',
  minHeight: '44px',
  minWidth: '64px',
  paddingInline: '4px',
  textAlign: 'center',
  textTransform: 'uppercase',
  letterSpacing: '0.04em',
  color: 'fieldInk',
  borderBottom: '3px solid',
  borderBottomColor: 'fieldInkMuted',
  _hover: { borderBottomColor: 'fieldInk' },
})

export function BallNav() {
  return (
    <nav className={nav} aria-label="Main">
      <a href="/work" className={link}>
        Work
      </a>
      <a href="/about" className={link}>
        About
      </a>
    </nav>
  )
}
