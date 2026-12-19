import { css } from '../../styled-system/css'
import { identity } from '../content/about'
import { DOT } from './generated/cap'

const footLink = css({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: '44px',
  minWidth: '44px',
  paddingInline: '4px',
  fontSize: '16px',
  fontWeight: '600',
  _hover: { color: 'accentAlt' },
})

export function Sidebar() {
  return (
    <footer
      className={css({
        bg: 'field',
        color: 'fieldInk',
        paddingInline: { base: '16px', md: '32px', xl: '64px' },
        paddingTop: { base: '24px', xl: '28px' },
        paddingBottom: { base: '32px', md: '24px', xl: '28px' },
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'center',
        rowGap: '8px',
        columnGap: '16px',
      })}
    >
      <div
        className={css({
          fontFamily: 'body',
          fontSize: '13px',
          fontWeight: '700',
          letterSpacing: '0.09em',
          textTransform: 'uppercase',
          lineHeight: '1.3',
          color: 'fieldInkMuted',
        })}
      >
        {`${identity.name}${DOT}${identity.role}${DOT}Ashburn,\u00A0Virginia`}
      </div>
      <nav
        aria-label="Footer"
        className={css({ display: 'flex', flexWrap: 'wrap', columnGap: '16px' })}
      >
        <a href={`mailto:${identity.email}`} className={footLink}>
          {identity.email}
        </a>
        <a href="/work" className={footLink}>
          Work
        </a>
        <a href="/about" className={footLink}>
          About
        </a>
      </nav>
    </footer>
  )
}
