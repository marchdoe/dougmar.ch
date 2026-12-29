import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'

const links = [
  { href: '/work', label: 'Work' },
  { href: '/about', label: 'About' },
  { href: `mailto:${identity.email}`, label: identity.email },
]

export function SiteFooter() {
  return (
    <footer
      className={css({
        bg: 'field',
        color: 'fieldInk',
        paddingTop: { base: '40px', md: '48px', xl: '56px' },
        paddingBottom: { base: '44px', md: '48px', xl: '56px' },
        paddingInline: { base: '16px', md: '32px', xl: '48px' },
        display: { base: 'block', md: 'grid' },
        gridTemplateColumns: { md: '1fr auto' },
        alignItems: 'end',
      })}
    >
      <div>
        <a
          href="/"
          className={css({
            display: 'block',
            width: 'fit-content',
            fontFamily: 'display',
            fontWeight: 'bold',
            fontSize: { base: '40px', xl: '56px' },
            letterSpacing: '-0.04em',
            lineHeight: '1.1',
            _hover: { textDecoration: 'underline' },
          })}
        >
          {identity.name}
        </a>
        <p
          className={css({
            color: 'fieldInkMuted',
            marginTop: '8px',
            fontSize: { base: '14px', xl: '16px' },
          })}
        >
          {identity.role}, Ashburn, Virginia
        </p>
      </div>
      <nav
        aria-label="Footer"
        className={css({
          display: 'flex',
          flexWrap: 'wrap',
          rowGap: '4px',
          columnGap: '24px',
          marginTop: { base: '20px', md: '0' },
        })}
      >
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className={css({
              display: 'flex',
              alignItems: 'center',
              minHeight: '44px',
              minWidth: '44px',
              fontWeight: '600',
              _hover: { textDecoration: 'underline' },
            })}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </footer>
  )
}
