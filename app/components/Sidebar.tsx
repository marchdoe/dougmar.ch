import { css } from '../../styled-system/css'
import { BrandLockup } from './BrandLockup'

export function Sidebar() {
  return (
    <header
      className={css({
        bg: 'surface',
        color: 'text',
        paddingTop: { base: '16px', md: 'clamp(24px, 4vw, 40px)' },
        paddingInline: '6vw',
        display: 'flex',
        flexDirection: 'column',
      })}
    >
      <a
        href="/"
        aria-label="Doug March, home"
        className={css({
          display: 'inline-flex',
          width: 'max-content',
          maxWidth: '100%',
          alignSelf: 'flex-start',
          color: 'text',
          _hover: { color: 'text' },
        })}
      >
        <BrandLockup variant="stacked-lg" mode="original" />
      </a>
    </header>
  )
}
