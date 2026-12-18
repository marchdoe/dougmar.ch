import { css } from '../../styled-system/css'
import { identity } from '../content/about'

const linkClass = css({
  minHeight: '44px',
  minWidth: '44px',
  paddingInline: '2px',
  display: 'inline-flex',
  alignItems: 'center',
  color: 'textMuted',
  overflowWrap: 'anywhere',
  _hover: { color: 'text' },
})

export function Sidebar() {
  return (
    <footer
      className={css({
        boxSizing: 'border-box',
        width: '100%',
        maxWidth: '1440px',
        marginInline: 'auto',
        paddingTop: '28px',
        paddingBottom: { base: '36px', md: '40px' },
        paddingInline: { base: '20px', md: '32px', xl: '48px' },
        display: 'flex',
        flexWrap: 'wrap',
        rowGap: '6px',
        columnGap: '28px',
        alignItems: 'center',
        color: 'textMuted',
        fontSize: '14px',
        borderTopWidth: '1px',
        borderTopStyle: 'solid',
        borderTopColor: 'border',
      })}
    >
      <span
        className={css({
          fontFamily: 'display',
          fontSize: '22px',
          color: 'text',
          marginRight: 'auto',
          width: { base: '100%', md: 'auto' },
        })}
      >
        {identity.name}
      </span>
      <a href={`mailto:${identity.email}`} className={linkClass}>
        {identity.email}
      </a>
      <a href="/work" className={linkClass}>
        Work
      </a>
      <a href="/about" className={linkClass}>
        About
      </a>
    </footer>
  )
}
