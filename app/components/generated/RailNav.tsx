import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'

const linkClass = css({
  display: 'flex',
  alignItems: 'center',
  minHeight: '44px',
  paddingBlock: '4px',
  paddingInline: '2px',
  borderBottomWidth: '1px',
  borderBottomStyle: 'solid',
  borderBottomColor: 'fieldBorder',
  fontFamily: 'display',
  fontSize: '21px',
  fontVariant: 'small-caps',
  textTransform: 'lowercase',
  letterSpacing: '0.06em',
  color: 'fieldInk',
  transition: 'color 0.18s ease',
  _hover: {
    color: 'fieldInkMuted',
    paddingLeft: '10px',
    textDecoration: 'underline',
    textUnderlineOffset: '4px',
  },
  xl: { fontSize: '26px' },
})

export function RailNav() {
  return (
    <nav
      aria-label="Primary"
      className={css({
        marginTop: '28px',
        borderTopWidth: '1px',
        borderTopStyle: 'solid',
        borderTopColor: 'fieldBorder',
      })}
    >
      <a href="/" className={linkClass}>
        work
      </a>
      <a href="/about" className={linkClass}>
        about
      </a>
      <a href={`mailto:${identity.email}`} className={linkClass}>
        contact
      </a>
    </nav>
  )
}
