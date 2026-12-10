import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'

const link = css({
  textStyle: 'sm',
  textTransform: 'lowercase',
  color: 'textMuted',
  fontWeight: 'medium',
  paddingBlock: '10px',
  minHeight: '44px',
  display: 'flex',
  alignItems: 'center',
  _hover: { color: 'accent', textDecoration: 'none' },
})

export function NavRow() {
  return (
    <nav
      aria-label="Primary"
      className={css({ display: { base: 'flex', lg: 'none' }, gap: '22px', marginTop: '26px' })}
    >
      <a href="/work" className={link}>
        work
      </a>
      <a href="/about" className={link}>
        about
      </a>
      <a href={`mailto:${identity.email}`} className={link}>
        contact
      </a>
    </nav>
  )
}
