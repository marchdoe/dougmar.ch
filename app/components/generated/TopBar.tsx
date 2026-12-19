import { css, cx } from '../../../styled-system/css'
import { capClass } from './cap'

type NavLink = { href: string; label: string }

export const homeLinks: NavLink[] = [
  { href: '/work', label: 'Work' },
  { href: '/about', label: 'About' },
]

export const interiorLinks: NavLink[] = [{ href: '/', label: 'Home' }, ...homeLinks]

export function TopBar({ label, links }: { label: string; links: NavLink[] }) {
  return (
    <div
      className={css({
        display: 'flex',
        flexWrap: 'wrap',
        flexDirection: { base: 'row', xl: 'column' },
        justifyContent: 'space-between',
        alignItems: { base: 'center', xl: 'flex-start' },
        columnGap: '12px',
        rowGap: { base: '0', xl: '20px' },
        paddingTop: { base: '10px', md: '24px', xl: '0' },
        paddingRight: { base: '12px', md: '24px', xl: '0' },
        paddingLeft: { base: '16px', md: '32px', xl: '0' },
      })}
    >
      <div className={cx(capClass, css({ color: 'textMuted' }))}>{label}</div>
      <nav
        aria-label="Primary"
        className={css({
          display: 'flex',
          flexDirection: { base: 'row', xl: 'column' },
          marginLeft: { base: '0', xl: '-3px' },
        })}
      >
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className={css({
              display: 'flex',
              alignItems: 'center',
              minHeight: { base: '44px', xl: '72px' },
              minWidth: '44px',
              paddingInline: { base: '10px', md: '14px', xl: '0' },
              fontFamily: 'display',
              fontWeight: '700',
              fontSize: { base: '22px', md: '28px', xl: '64px' },
              lineHeight: { base: '1.2', xl: '1' },
              letterSpacing: { base: '-0.015em', xl: '-0.03em' },
            })}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </div>
  )
}
