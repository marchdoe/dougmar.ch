import { css } from '../../styled-system/css'
import { identity } from '../content/about'
import { BrandLockup } from './BrandLockup'

const navLink = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: { base: 'center', md: 'flex-start' },
  minHeight: '44px',
  paddingInline: { base: '0', md: '2px' },
  borderTopWidth: '1px',
  borderTopStyle: 'solid',
  borderTopColor: 'border',
  fontFamily: 'body',
  textStyle: 'sm',
  fontVariant: 'small-caps',
  letterSpacing: 'wide',
  textTransform: 'lowercase',
  color: 'textMuted',
  _hover: { color: 'accent' },
  _last: { borderBottomWidth: '1px', borderBottomStyle: 'solid', borderBottomColor: 'border' },
})

export function Sidebar() {
  return (
    <header
      className={css({
        bg: 'bg',
        paddingTop: 'clamp(28px, 5vh, 48px)',
        paddingInline: 'clamp(24px, 6vw, 112px)',
      })}
    >
      <div
        className={css({
          display: 'flex',
          flexDirection: { base: 'column', md: 'row' },
          alignItems: { base: 'center', md: 'flex-start' },
          justifyContent: { base: 'flex-start', md: 'space-between' },
          gap: '18px',
          width: '100%',
        })}
      >
        <a
          href="/"
          aria-label="Doug March, home"
          className={css({ display: 'block', color: 'text' })}
        >
          <BrandLockup variant="stacked-lg" mode="original" />
        </a>
        <nav
          aria-label="Primary"
          className={css({
            display: 'flex',
            flexDirection: 'column',
            width: '100%',
            maxWidth: { base: '260px', md: '220px' },
            marginTop: { base: '4px', md: '0' },
          })}
        >
          <a href="/work" className={navLink}>
            work
          </a>
          <a href="/about" className={navLink}>
            about
          </a>
          <a href={`mailto:${identity.email}`} className={navLink}>
            contact
          </a>
        </nav>
      </div>
    </header>
  )
}
