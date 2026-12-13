import { css, cx } from '../../../styled-system/css'

const LINKS = [
  { href: '/work', label: 'Work' },
  { href: '/about', label: 'About' },
]

const navBox = css({
  display: 'flex',
  borderTop: '2px solid',
  borderTopColor: 'borderStrong',
})

const link = css({
  flex: '1',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  minHeight: '56px',
  fontFamily: 'display',
  fontWeight: 'bold',
  fontVariationSettings: "'wdth' 118",
  fontSize: '24px',
  letterSpacing: '-0.01em',
  lineHeight: '1',
  color: 'text',
  borderBottom: '2px solid',
  borderBottomColor: 'borderStrong',
  paddingInline: '2px',
  _hover: { color: 'accent' },
  '& + a': {
    borderLeft: '2px solid',
    borderLeftColor: 'borderStrong',
    paddingLeft: '14px',
  },
})

const arrow = css({ fontStyle: 'normal', fontSize: '20px', color: 'accent' })

export function PrimaryNav({ className }: { className?: string }) {
  return (
    <nav aria-label="Primary" className={cx(navBox, className)}>
      {LINKS.map((l) => (
        <a key={l.href} href={l.href} className={link}>
          {l.label}
          <span className={arrow}>→</span>
        </a>
      ))}
    </nav>
  )
}
