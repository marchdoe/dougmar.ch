import { css } from '../../styled-system/css'
import { identity } from '../content/about'

const navLink = css({
  display: 'flex',
  alignItems: 'center',
  minHeight: '44px',
  color: 'text',
  fontFamily: 'display',
  fontWeight: 'bold',
  textTransform: 'lowercase',
  textStyle: 'lg',
  letterSpacing: 'wide',
  borderBottomWidth: '1px',
  borderBottomStyle: 'solid',
  borderBottomColor: 'border',
  '&:first-child': {
    borderTopWidth: '1px',
    borderTopStyle: 'solid',
    borderTopColor: 'border',
  },
  _hover: { color: 'accentAlt' },
})

const smallCapsLine = css({
  textStyle: 'xs',
  letterSpacing: 'wider',
  fontVariantCaps: 'all-small-caps',
  textTransform: 'lowercase',
  color: 'textFaint',
})

export function Sidebar() {
  return (
    <footer
      className={css({
        bg: 'bg',
        borderTopWidth: '2px',
        borderTopStyle: 'solid',
        borderTopColor: 'borderStrong',
        display: 'grid',
        gridTemplateColumns: { base: '1fr', md: '1fr 1.4fr' },
        alignItems: { md: 'start' },
        gap: '28px',
        minHeight: { md: '160px', lg: '200px' },
        paddingTop: { base: '34px', lg: '44px' },
        paddingBottom: { base: '40px', lg: '44px' },
        paddingInline: 'clamp(20px, 6vw, 112px)',
      })}
    >
      <nav
        aria-label="Primary"
        className={css({ display: 'flex', flexDirection: 'column', maxWidth: { md: '360px' } })}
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
      <div
        className={css({
          display: 'flex',
          flexDirection: 'column',
          gap: '5px',
          color: 'textMuted',
          textAlign: { md: 'right' },
          alignItems: { md: 'flex-end' },
        })}
      >
        <span
          className={css({
            fontFamily: 'display',
            fontWeight: 'bold',
            fontVariant: 'small-caps',
            letterSpacing: 'wide',
            textStyle: '2xl',
            lineHeight: 'tight',
            color: 'text',
          })}
        >
          {identity.name}
        </span>
        <span className={css({ marginTop: '4px' })}>
          <span className={smallCapsLine}>{identity.role}</span>
        </span>
        <span className={css({ textStyle: 'base' })}>Aldie, Virginia</span>
        <span className={css({ textStyle: 'base' })}>© 2026</span>
        <span
          className={css({
            textStyle: 'xs',
            color: 'textFaint',
            marginTop: '10px',
            maxWidth: '50ch',
          })}
        >
          On rotation: My Morning Jacket, The War on Drugs, Guided by Voices.
        </span>
      </div>
    </footer>
  )
}
