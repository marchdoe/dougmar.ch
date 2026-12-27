import { css } from '../../styled-system/css'
import { BrandLockup } from './BrandLockup'
import { NavWords } from './generated/NavWords'

// The shell is folded into the hero. Pages that hang their own beam carry
// data-hung-head, and this plain beam steps aside for them.
export function Sidebar() {
  return (
    <header
      className={css({
        display: 'block',
        maxWidth: '1440px',
        marginInline: 'auto',
        paddingInline: { base: '20px', sm: '48px' },
        '&:has(+ main [data-hung-head])': { display: 'none' },
      })}
    >
      <div
        className={css({
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          minHeight: '80px',
        })}
      >
        <a
          href="/"
          aria-label="Doug March, home"
          className={css({ display: 'flex', alignItems: 'center', minHeight: '44px' })}
        >
          <BrandLockup variant="mark-only-md" mode="original" />
        </a>
        <NavWords className={css({ fontSize: { base: '28px', sm: '33px', xl: '52px' } })} />
      </div>
      <div className={css({ height: '8px', bg: 'borderStrong' })} />
    </header>
  )
}
