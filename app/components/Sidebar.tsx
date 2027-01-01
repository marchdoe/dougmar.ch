import { css } from '../../styled-system/css'
import { identity } from '../content/about'

const foot = css({
  bg: 'field',
  color: 'fieldInk',
  paddingTop: { base: '28px', xl: '24px' },
  paddingBottom: { base: '32px', xl: '24px' },
  paddingInline: { base: '16px', md: '28px', xl: '32px' },
  display: { base: 'block', xl: 'flex' },
  justifyContent: 'space-between',
  alignItems: 'center',
})

const links = css({
  display: 'flex',
  flexWrap: 'wrap',
  columnGap: '28px',
  rowGap: '0px',
  marginTop: { base: '8px', xl: '0px' },
})

const link = css({
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: '44px',
  minWidth: '44px',
  fontSize: '16px',
  fontWeight: '600',
  _hover: { textDecoration: 'underline' },
})

// The navigation is folded into the sheets at the top of each page, so the
// shell itself only carries the foot.
export function Sidebar() {
  return (
    <footer className={foot}>
      <p className={css({ fontSize: '15px' })}>Ashburn, Virginia</p>
      <nav aria-label="Footer" className={links}>
        <a href="/work" className={link}>
          Work
        </a>
        <a href="/about" className={link}>
          About
        </a>
        <a href={`mailto:${identity.email}`} className={link}>
          {identity.email}
        </a>
      </nav>
    </footer>
  )
}
