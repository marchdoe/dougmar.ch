import { css } from '../../styled-system/css'
import { identity } from '../content/about'

// shell_posture: none. The shell is the ruled colophon at the foot, links only.
// Mockup bone-400 separator has no semantic token; nearest is textFaint.
function Sep() {
  return (
    <span aria-hidden="true" className={css({ color: 'textFaint', marginInline: '0.5em' })}>
      /
    </span>
  )
}

const linkClass = css({
  fontSize: '15px',
  color: 'text',
  fontWeight: 'bold',
  paddingBlock: '8px',
  minHeight: '44px',
  display: 'inline-flex',
  alignItems: 'center',
  _hover: {
    textDecoration: 'underline',
    textUnderlineOffset: '5px',
    textDecorationColor: 'accent',
  },
})

export function Sidebar() {
  return (
    <footer
      className={css({
        bg: 'bg',
        borderTopWidth: '2px',
        borderTopStyle: 'solid',
        borderTopColor: 'borderStrong',
        paddingTop: { base: '40px', lg: '64px' },
        paddingBottom: { base: '48px', lg: '64px' },
        paddingInline: { base: '28px', lg: '6vw' },
        fontFamily: 'body',
      })}
    >
      <div
        className={css({
          display: 'flex',
          flexDirection: { base: 'column', lg: 'row' },
          justifyContent: { base: 'flex-start', lg: 'space-between' },
          alignItems: { base: 'stretch', lg: 'flex-end' },
          flexWrap: { base: 'nowrap', lg: 'wrap' },
          gap: { base: '22px', lg: '32px' },
        })}
      >
        <div className={css({ fontSize: '15px', color: 'textMuted', letterSpacing: '0.01em' })}>
          {identity.name}
          <Sep />
          {identity.role}
          <Sep />
          Ashburn, VA
          <Sep />
          2026
        </div>
        <div className={css({ fontSize: '15px', color: 'textMuted', letterSpacing: '0.01em' })}>
          {/* Mockup bone-500 label: nearest semantic token is textFaint. */}
          <span
            className={css({
              display: 'block',
              fontSize: '12px',
              letterSpacing: 'widest',
              textTransform: 'uppercase',
              color: 'textFaint',
              marginBottom: '5px',
            })}
          >
            In rotation
          </span>
          Tobin Sprout &amp; Guided by Voices
        </div>
        <div className={css({ display: 'flex', columnGap: '28px', rowGap: '0', flexWrap: 'wrap' })}>
          <a href="/" className={linkClass}>
            Index
          </a>
          <a href="/about" className={linkClass}>
            About
          </a>
          <a href={`mailto:${identity.email}`} className={linkClass}>
            Contact
          </a>
        </div>
      </div>
    </footer>
  )
}
