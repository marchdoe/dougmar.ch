import { css, cx } from '../../../styled-system/css'

const LINKS = [
  { href: '/work', label: 'Work' },
  { href: '/about', label: 'About' },
]

const link = css({
  fontFamily: 'display',
  fontSize: { base: '30px', sm: '40px', lg: '44px' },
  lineHeight: '1',
  textDecoration: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '10px',
  minHeight: { base: '48px', sm: '64px', lg: '72px' },
  color: 'text',
  borderTop: '1px solid',
  borderTopColor: 'border',
  _last: { borderBottom: '1px solid', borderBottomColor: 'border' },
  _hover: { color: 'accentAlt' },
})

const arrow = css({ fontFamily: 'body', fontSize: '20px', color: 'accent' })

export function HeroNav({ label, className }: { label: string; className: string }) {
  return (
    <nav
      aria-label={label}
      className={cx(css({ display: 'flex', flexDirection: 'column' }), className)}
    >
      {LINKS.map((l) => (
        <a key={l.href} href={l.href} className={link}>
          {l.label}
          <span aria-hidden="true" className={arrow}>
            →
          </span>
        </a>
      ))}
    </nav>
  )
}
