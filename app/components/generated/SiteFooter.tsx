import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'

// The mockup's indigo colophon field (#2D2B65) has no semantic token.
// Nearest semantic match: accent as the ground, accentText as its ink.
const linkCls = css({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: '44px',
  minWidth: '44px',
  paddingInline: '4px',
  fontVariant: 'small-caps',
  textTransform: 'lowercase',
  letterSpacing: 'wide',
  fontSize: 'sm',
  color: 'accentText',
  textDecoration: 'underline',
  textUnderlineOffset: '4px',
  _hover: { color: 'accentText', textDecoration: 'none' },
})

export function SiteFooter() {
  return (
    <footer
      className={css({
        bg: 'accent',
        color: 'accentText',
        borderTopWidth: '2px',
        borderTopStyle: 'solid',
        borderTopColor: 'borderStrong',
        paddingTop: { base: '52px', lg: '56px' },
        paddingBottom: { base: '60px', lg: '64px' },
        paddingInline: { base: '5vw', lg: '6vw' },
        display: 'flex',
        flexDirection: 'column',
        gap: '26px',
      })}
    >
      <div
        className={css({
          fontFamily: 'display',
          fontWeight: 'bold',
          fontSize: { base: '40px', lg: '72px' },
          lineHeight: '0.95',
          letterSpacing: 'tight',
        })}
      >
        {identity.name}
      </div>
      <div
        className={css({
          display: 'flex',
          flexWrap: 'wrap',
          rowGap: '8px',
          columnGap: '32px',
          fontSize: 'sm',
        })}
      >
        <span className={css({ fontWeight: 'bold' })}>Ashburn, VA</span>
        <span>{identity.role}</span>
        <span>© 2026</span>
      </div>
      <p className={css({ fontSize: 'sm', lineHeight: 'normal', maxWidth: '50ch' })}>
        <b>On rotation:</b> Guided by Voices · The War on Drugs · Radiohead
      </p>
      <div className={css({ display: 'flex', flexWrap: 'wrap', columnGap: '20px' })}>
        <a href="/about" className={linkCls}>
          About
        </a>
        <a href={`mailto:${identity.email}`} className={linkCls}>
          Contact
        </a>
      </div>
      <div className={css({ fontSize: '2xs', letterSpacing: 'wide' })}>
        Aldie · Virginia · MMXXVI
      </div>
    </footer>
  )
}
