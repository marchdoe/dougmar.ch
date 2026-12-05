import { css } from '../../styled-system/css'
import { identity } from '../content/about'
import { BrandLockup } from './BrandLockup'

const links = [
  { num: '01', label: 'Work', href: '/#work' },
  { num: '02', label: 'About', href: '/about' },
]

const navLink = css({
  fontFamily: 'body',
  fontWeight: 'bold',
  fontSize: '13px',
  textTransform: 'uppercase',
  letterSpacing: '0.09em',
  color: 'text',
  display: 'inline-flex',
  alignItems: 'center',
  gap: '6px',
  minHeight: '44px',
  paddingBlock: '4px',
  borderBottomWidth: '2px',
  borderBottomStyle: 'solid',
  borderBottomColor: 'bg',
  _hover: { color: 'accent', borderBottomColor: 'accent' },
})

// dark scheme: accent sits under 4.5:1 on bg, accentAlt clears it
const num = css({ color: { base: 'accent', _dark: 'accentAlt' }, fontWeight: 'bold' })

export function Sidebar() {
  return (
    <header
      className={css({
        bg: 'bg',
        color: 'text',
        paddingTop: { base: '26px', md: '36px' },
        paddingBottom: { base: '24px', md: '28px' },
        paddingInline: { base: '24px', md: '5vw' },
        minHeight: { md: '140px' },
      })}
    >
      <BrandLockup variant="stacked-md" mode="original" />
      <nav
        aria-label="Primary"
        className={css({
          display: 'flex',
          flexWrap: 'wrap',
          columnGap: '18px',
          rowGap: '0',
          marginTop: '16px',
        })}
      >
        {links.map((link) => (
          <a key={link.href} href={link.href} className={navLink}>
            <span className={num}>{link.num}</span> {link.label}
          </a>
        ))}
        <a href={`mailto:${identity.email}`} className={navLink}>
          <span className={num}>03</span> Contact
        </a>
      </nav>
      <div
        className={css({
          fontSize: '12px',
          letterSpacing: '0.055em',
          textTransform: 'uppercase',
          color: 'textMuted',
          lineHeight: '1.6',
          maxWidth: '42ch',
          marginTop: '6px',
        })}
      >
        Aldie, VA · Overcast 64° · 9.4h daylight · Waning crescent · Dec 5
      </div>
    </header>
  )
}
