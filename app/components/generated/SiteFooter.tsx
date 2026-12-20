import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'

const link = css({
  minHeight: '44px',
  minWidth: '44px',
  display: 'inline-flex',
  alignItems: 'center',
  textDecoration: 'none',
  _hover: { color: 'accentAlt' },
})

export function SiteFooter() {
  return (
    <footer
      className={css({
        bg: 'bg',
        paddingTop: { base: '32px', lg: '36px' },
        paddingBottom: { base: '40px', sm: '44px', lg: '48px' },
        paddingInline: { base: '20px', sm: '40px', lg: '64px' },
        display: 'grid',
        gap: { base: '14px', sm: '32px' },
        gridTemplateColumns: { sm: '1fr auto auto' },
        alignItems: { sm: 'center' },
        fontSize: '14px',
        color: 'textMuted',
      })}
    >
      <span className={css({ color: 'text' })}>
        {identity.name}, {identity.role}, Ashburn, Virginia
      </span>
      <a href={`mailto:${identity.email}`} className={link}>
        {identity.email}
      </a>
      <nav aria-label="Footer" className={css({ display: 'flex', gap: '24px' })}>
        <a href="/work" className={link}>
          Work
        </a>
        <a href="/about" className={link}>
          About
        </a>
      </nav>
    </footer>
  )
}
