import { css } from '../../styled-system/css'
import { identity } from '../content/about'

const footLink = css({
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: '44px',
  paddingInline: '2',
  fontWeight: 'semibold',
  color: 'text',
  textDecoration: 'underline',
  textUnderlineOffset: '3px',
  textDecorationColor: 'accent',
})

export function Sidebar() {
  return (
    <footer
      className={css({
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'center',
        rowGap: '4px',
        columnGap: '20px',
        paddingTop: { base: '16px', xl: '22px' },
        paddingBottom: { base: '24px', xl: '30px' },
        fontSize: '14px',
        color: 'textMuted',
      })}
    >
      <span>{identity.name}, Ashburn, Virginia</span>
      <nav
        aria-label="Footer"
        className={css({ display: 'flex', flexWrap: 'wrap', rowGap: '0', columnGap: '10px' })}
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
