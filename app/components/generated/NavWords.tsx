import { css, cx } from '../../../styled-system/css'

const row = css({
  display: 'flex',
  gap: '0.5em',
  fontFamily: 'display',
  fontWeight: 'bold',
  lineHeight: '1',
})

const word = css({
  display: 'flex',
  alignItems: 'center',
  minHeight: '44px',
  minWidth: '44px',
  '&:is(:hover, :focus-visible)': {
    textDecoration: 'underline',
    textDecorationThickness: '0.08em',
    textUnderlineOffset: '0.14em',
  },
})

export function NavWords({ className }: { className: string }) {
  return (
    <nav aria-label="Main" className={cx(row, className)}>
      <a href="/work" className={word}>
        Work
      </a>
      <a href="/about" className={word}>
        About
      </a>
    </nav>
  )
}
