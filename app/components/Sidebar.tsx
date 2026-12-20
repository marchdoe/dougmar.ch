import { css } from '../../styled-system/css'
import { BrandLockup } from './BrandLockup'

export function Sidebar() {
  return (
    <header
      className={css({
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '14px',
        bg: 'bg',
        color: 'text',
        paddingTop: { base: '20px', sm: '32px', lg: '40px' },
        paddingInline: { base: '20px', sm: '40px', lg: '64px' },
      })}
    >
      <div
        className={css({
          fontSize: '13px',
          lineHeight: '1.35',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          color: 'textMuted',
          fontWeight: '500',
        })}
      >
        Aldie, Virginia
        <br />
        Sunday 20 December 2026
      </div>
      <BrandLockup variant="mark-only-md" mode="original" />
    </header>
  )
}
