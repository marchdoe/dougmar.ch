import { css } from '../../styled-system/css'
import { BrandLockup } from './BrandLockup'

export function Sidebar() {
  return (
    <header
      className={css({
        display: 'flex',
        flexDirection: { base: 'column', lg: 'row' },
        alignItems: { base: 'flex-start', lg: 'center' },
        flexWrap: { lg: 'wrap' },
        gap: { base: '12px', lg: '28px' },
        paddingTop: { base: '56px', lg: '60px' },
        paddingInline: { base: '7vw', lg: '6vw' },
        color: 'text',
      })}
    >
      <a
        href="/"
        aria-label="Doug March, home"
        className={css({
          display: 'inline-flex',
          alignItems: 'center',
          color: 'text',
          _hover: { color: 'text' },
        })}
      >
        <BrandLockup variant="horizontal-md" mode="original" />
      </a>
      <div
        className={css({
          fontFamily: 'display',
          fontSize: '2xs',
          lineHeight: '1.5',
          letterSpacing: '0.02em',
          color: 'textMuted',
        })}
      >
        Aldie, VA · overcast · 54°F · 9.4 hrs light
      </div>
    </header>
  )
}
