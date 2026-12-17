import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'
import { BrandLockup } from '../BrandLockup'

const link = css({
  minHeight: '44px',
  minWidth: '44px',
  display: 'inline-flex',
  alignItems: 'center',
  paddingRight: '12px',
  fontWeight: 'bold',
  fontSize: 'sm',
  letterSpacing: 'wider',
  textTransform: 'uppercase',
  color: 'text',
  _hover: { color: 'accent' },
})

export function SiteFooter() {
  return (
    <footer
      className={css({
        bg: 'surface',
        color: 'text',
        display: 'flex',
        flexDirection: { base: 'column', md: 'row' },
        flexWrap: 'wrap',
        alignItems: { base: 'flex-start', md: 'center' },
        justifyContent: { md: 'space-between' },
        gap: '18px',
        paddingTop: { base: '28px', md: '32px' },
        paddingBottom: '32px',
        paddingInline: { base: '16px', md: '32px', xl: '56px' },
      })}
    >
      <div className={css({ display: 'flex', alignItems: 'center', gap: '12px' })}>
        <BrandLockup variant="mark-only-md" mode="original" />
        <div className={css({ display: 'flex', flexDirection: 'column', gap: '2px' })}>
          <span
            className={css({
              fontFamily: 'display',
              fontWeight: 'bold',
              fontStyle: 'italic',
              fontSize: '22px',
              lineHeight: '1.1',
              letterSpacing: '-0.015em',
              textTransform: 'uppercase',
            })}
          >
            {identity.name}
          </span>
          <span className={css({ fontSize: 'xs', color: 'textMuted' })}>{identity.role}</span>
        </div>
      </div>
      <nav aria-label="Footer" className={css({ display: 'flex', gap: '4px', flexWrap: 'wrap' })}>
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
      <small className={css({ fontSize: 'xs', color: 'textFaint' })}>Ashburn, Virginia</small>
    </footer>
  )
}
