import { css } from '../../styled-system/css'
import { identity } from '../content/about'
import { FooterLedger } from './generated/FooterLedger'

const links = [
  { n: '01', label: 'work', href: '/work' },
  { n: '02', label: 'about', href: '/about' },
  { n: '03', label: 'contact', href: `mailto:${identity.email}` },
]

export function Sidebar() {
  return (
    <footer
      className={css({
        bg: 'bgAlt',
        borderTop: '3px solid',
        borderTopColor: 'borderStrong',
        paddingTop: '24px',
        paddingBottom: '28px',
        paddingInline: '5vw',
        display: 'flex',
        flexDirection: { base: 'column', lg: 'row' },
        justifyContent: { base: 'flex-start', lg: 'space-between' },
        alignItems: { base: 'stretch', lg: 'flex-end' },
        minHeight: { lg: '140px' },
        gap: '20px',
      })}
    >
      <nav aria-label="Primary">
        <ul
          className={css({
            listStyle: 'none',
            margin: '0',
            padding: '0',
            display: 'flex',
            flexDirection: { base: 'column', lg: 'row' },
            columnGap: { base: '0', lg: '28px' },
          })}
        >
          {links.map((l) => (
            <li
              key={l.label}
              className={css({
                borderBottom: { base: '1px solid', lg: 'none' },
                borderBottomColor: 'surface',
              })}
            >
              <a
                href={l.href}
                className={css({
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  minHeight: '44px',
                  minWidth: '44px',
                  fontSize: 'base',
                  fontVariant: 'small-caps',
                  textTransform: 'lowercase',
                  letterSpacing: 'wide',
                  color: 'accent',
                  _hover: { color: 'accentAlt' },
                })}
              >
                {/* textFaint measured under 4.5:1 on bgAlt; textMuted clears it */}
                <span
                  className={css({
                    fontFamily: 'display',
                    fontSize: 'xs',
                    color: 'textMuted',
                    fontVariant: 'normal',
                    letterSpacing: 'normal',
                  })}
                >
                  {l.n}
                </span>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <FooterLedger />
    </footer>
  )
}
