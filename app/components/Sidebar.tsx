import { css } from '../../styled-system/css'
import { identity } from '../content/about'

const ribbon = css({
  display: 'grid',
  gridTemplateColumns: { base: 'minmax(0, 1fr)', md: 'minmax(0, 1fr) auto' },
  alignItems: { md: 'center' },
  gap: '12px',
  paddingInline: 'var(--rail)',
  paddingTop: { base: '26px', xl: '30px' },
  paddingBottom: { base: '22px', xl: '30px' },
  bg: 'accent',
  color: 'accentText',
  borderBlockWidth: 'var(--sel)',
  borderBlockStyle: 'solid',
  borderBlockColor: 'borderStrong',
})

const nameLine = css({
  display: 'block',
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: { base: '24px', xl: '32px' },
  lineHeight: '1.2',
  letterSpacing: '-0.02em',
})

const links = css({ display: 'flex', flexWrap: 'wrap', columnGap: '24px' })

const link = css({
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: '44px',
  minWidth: '44px',
  fontWeight: 'bold',
  fontSize: '16px',
  textUnderlineOffset: '6px',
  _hover: { textDecorationLine: 'underline' },
})

/* The shell is folded into the hero, so this slot carries the foot ribbon. */
export function Sidebar() {
  return (
    <footer className={ribbon}>
      <div>
        <strong className={nameLine}>{identity.name}</strong>
        <p className={css({ fontSize: '15px' })}>{identity.role}, Ashburn, Virginia</p>
      </div>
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
