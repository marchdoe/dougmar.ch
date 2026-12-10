import { css } from '../../styled-system/css'
import { identity } from '../content/about'
import { BrandLockup } from './BrandLockup'

const linkClass = css({
  fontFamily: 'body',
  fontWeight: 'medium',
  textStyle: 'sm',
  textTransform: 'lowercase',
  letterSpacing: '0.01em',
  color: 'textMuted',
  paddingBlock: '11px',
  borderTopWidth: '1px',
  borderTopStyle: 'solid',
  borderTopColor: 'border',
  display: 'flex',
  alignItems: 'center',
  minHeight: '44px',
  _last: { borderBottomWidth: '1px', borderBottomStyle: 'solid', borderBottomColor: 'border' },
  _hover: { color: 'accent', textDecoration: 'none' },
})

export function Sidebar() {
  return (
    <header
      className={css({
        minHeight: '120px',
        paddingTop: '24px',
        paddingBottom: '18px',
        paddingInline: 'clamp(24px, 6vw, 112px)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: '14px',
        bg: 'bg',
      })}
    >
      <a
        href="/"
        aria-label="Doug March, home"
        className={css({
          display: 'inline-flex',
          alignItems: 'center',
          color: 'text',
          _hover: { color: 'text', textDecoration: 'none' },
        })}
      >
        <BrandLockup variant="horizontal-md" mode="original" />
      </a>
      <nav
        aria-label="Primary"
        className={css({
          display: { base: 'none', lg: 'flex' },
          flexDirection: 'column',
          width: '168px',
          marginTop: '4px',
        })}
      >
        <a href="/work" className={linkClass}>
          work
        </a>
        <a href="/about" className={linkClass}>
          about
        </a>
        <a href={`mailto:${identity.email}`} className={linkClass}>
          contact
        </a>
      </nav>
    </header>
  )
}
