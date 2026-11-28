import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'

const link = css({
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: '44px',
  paddingInline: '10px',
  fontFamily: 'body',
  fontVariant: 'small-caps',
  textTransform: 'lowercase',
  letterSpacing: 'wide',
  textStyle: 'sm',
  fontWeight: 'medium',
  lineHeight: '1',
  color: 'textMuted',
  _hover: { color: 'accent' },
})

export function FoldedNav() {
  return (
    <nav
      aria-label="Primary"
      className={css({
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        columnGap: 'clamp(14px, 4vw, 42px)',
      })}
    >
      <a href="/#work" className={link}>
        Work
      </a>
      <a href="/about" className={link}>
        About
      </a>
      <a href={`mailto:${identity.email}`} className={link}>
        Contact
      </a>
    </nav>
  )
}
