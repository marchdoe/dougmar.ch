import { css } from '../../styled-system/css'
import { identity } from '../content/about'
import { BrandLockup } from './BrandLockup'

const links = [
  { label: 'Work', href: '/#work' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: `mailto:${identity.email}` },
]

// Rail width is 288px rather than the mockup's 160px so the horizontal-md
// lockup, sized by the component, fits inside the column with its padding
// and the document never runs past the 1440 viewport.
export function Sidebar() {
  return (
    <header
      className={css({
        bg: 'bg',
        display: 'flex',
        flexDirection: { base: 'row', lg: 'column' },
        flexWrap: { base: 'wrap', lg: 'nowrap' },
        alignItems: { base: 'center', lg: 'flex-start' },
        justifyContent: { base: 'space-between', lg: 'flex-start' },
        rowGap: { base: '10px', lg: '34px' },
        columnGap: '12px',
        paddingTop: { base: '12px', lg: '60px' },
        paddingBottom: { base: '12px', lg: '32px' },
        paddingInline: { base: '5vw', lg: '20px' },
        borderStyle: 'solid',
        borderColor: 'border',
        borderTopWidth: '0',
        borderRightWidth: '0',
        borderBottomWidth: { base: '1px', lg: '0' },
        borderLeftWidth: { base: '0', lg: '1px' },
        position: { base: 'relative', lg: 'sticky' },
        top: { lg: '0' },
        height: { lg: '100vh' },
        width: { lg: '288px' },
        flexShrink: '0',
        zIndex: '5',
        maxWidth: '100%',
      })}
    >
      <a
        href="/"
        className={css({ display: 'flex', alignItems: 'center', color: 'text', maxWidth: '100%' })}
      >
        <BrandLockup variant="horizontal-md" mode="original" />
      </a>
      <nav aria-label="Primary" className={css({ width: { lg: '100%' } })}>
        <ul
          className={css({
            display: 'flex',
            flexDirection: { base: 'row', lg: 'column' },
            alignItems: { base: 'center', lg: 'stretch' },
            gap: { base: '2px', lg: '0' },
            listStyle: 'none',
            margin: '0',
            padding: '0',
            borderBottomWidth: { base: '0', lg: '1px' },
            borderBottomStyle: 'solid',
            borderBottomColor: 'border',
          })}
        >
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className={css({
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: { base: 'center', lg: 'flex-start' },
                  minHeight: '44px',
                  minWidth: '44px',
                  paddingInline: { base: '7px', lg: '0' },
                  paddingBlock: { base: '0', lg: '11px' },
                  borderTopWidth: { base: '0', lg: '1px' },
                  borderTopStyle: 'solid',
                  borderTopColor: 'border',
                  fontFamily: 'body',
                  fontVariant: 'small-caps',
                  textTransform: 'lowercase',
                  letterSpacing: 'wide',
                  fontSize: 'sm',
                  fontWeight: 'bold',
                  color: 'textMuted',
                  _hover: { color: 'accent', textDecoration: 'underline' },
                })}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
