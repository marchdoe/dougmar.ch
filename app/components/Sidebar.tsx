import { css } from '../../styled-system/css'

const links = [
  { href: '/work', label: 'Work' },
  { href: '/about', label: 'About' },
]

/**
 * The top corner of every page. It keeps its own height in the flow, so routes
 * that do not know about it start below it. The umbrella and the inner page
 * panels pull themselves up underneath with a matching negative margin.
 */
export function Sidebar() {
  return (
    <header
      className={css({
        position: 'relative',
        zIndex: 2,
        boxSizing: 'border-box',
        width: '100%',
        maxWidth: '1600px',
        marginInline: 'auto',
        height: { base: '48px', md: '132px' },
        paddingTop: { base: '4px', md: '0' },
        paddingInline: { base: '16px', md: '0' },
        display: { base: 'flex', md: 'block' },
        justifyContent: 'flex-end',
        pointerEvents: 'none',
      })}
    >
      <nav
        aria-label="Main"
        className={css({
          display: 'flex',
          pointerEvents: 'auto',
          position: { base: 'static', md: 'absolute' },
          right: { md: '32px', xl: '48px' },
          top: { md: '20px', xl: '32px' },
          flexDirection: { base: 'row', md: 'column' },
          alignItems: { base: 'center', md: 'flex-end' },
          gap: { base: '20px', md: '0' },
        })}
      >
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className={css({
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-end',
              minHeight: { base: '44px', xl: '50px' },
              minWidth: '44px',
              fontFamily: 'display',
              fontWeight: 'bold',
              fontSize: { base: '20px', md: '28px', xl: '40px' },
              lineHeight: '1',
              letterSpacing: { base: '-0.02em', md: '-0.035em' },
              _hover: { textDecoration: 'underline' },
            })}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
