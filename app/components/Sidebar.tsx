import { css } from '../../styled-system/css'
import { identity } from '../content/about'

const inner = css({
  maxWidth: { base: '600px', xl: '1440px' },
  marginInline: 'auto',
  paddingInline: { base: '20px', xl: '64px' },
  paddingTop: { base: '32px', xl: '40px' },
  paddingBottom: { base: '40px', xl: '48px' },
  display: { base: 'block', xl: 'flex' },
  alignItems: 'center',
  gap: '48px',
})

const name = css({
  display: 'block',
  fontFamily: 'display',
  fontWeight: 'normal',
  fontSize: { base: '28px', xl: '32px' },
  lineHeight: '1.1',
})

const place = css({
  color: 'textMuted',
  margin: '0',
  marginTop: { base: '6px', xl: '0' },
  flex: { xl: '1' },
})

const links = css({
  display: 'flex',
  flexWrap: 'wrap',
  columnGap: '28px',
  rowGap: '0',
  marginTop: { base: '16px', xl: '0' },
})

const link = css({
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: '44px',
  minWidth: '44px',
  fontWeight: '500',
  _hover: { color: 'accent' },
})

// The day's shell folds the nav into the hero, so this slot is the plum footer band.
export function Sidebar() {
  return (
    <footer className={css({ bg: 'surface', color: 'text' })}>
      <div className={inner}>
        <span className={name}>{identity.name}</span>
        <p className={place}>{identity.role}, Ashburn, Virginia</p>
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
      </div>
    </footer>
  )
}
