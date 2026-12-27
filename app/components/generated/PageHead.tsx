import { css } from '../../../styled-system/css'
import { BrandLockup } from '../BrandLockup'
import { NavWords } from './NavWords'

const wire = css({
  position: 'absolute',
  left: { base: 'calc(100% - 39px)', sm: 'calc(66% - 1px)' },
  top: '30px',
  bottom: '0',
  width: '2px',
  bg: 'borderStrong',
})

// The mark's disc sits 42.1% across its box, so this shift centres it on the wire.
const mark = css({
  position: 'absolute',
  left: { base: 'calc(100% - 38px)', sm: '66%' },
  top: '0',
  display: 'block',
  width: 'max-content',
  minHeight: '44px',
  lineHeight: '0',
  transform: 'translateX(-42.1%)',
})

// Sized off the beam's own width: the longest one-word title runs just under
// 4.9em, so these steps keep it whole and clear of the wire at every width.
const heading = css({
  fontSize: { base: 'clamp(44px, 17cqw, 96px)', sm: 'clamp(64px, 12.8cqw, 160px)' },
  fontFamily: 'display',
  fontWeight: 'bold',
  lineHeight: '0.86',
  textTransform: 'uppercase',
  maxWidth: { base: 'calc(100% - 44px)', sm: '64%' },
  animation: 'settle 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
  animationDelay: '0ms',
})

// 64px tall under the beam until lg; hung pieces below reach back up by that much.
const nav = css({
  fontSize: { base: '28px', sm: '33px', xl: '52px' },
  alignItems: 'center',
  height: '64px',
  position: { lg: 'absolute' },
  top: { lg: '12px' },
  right: { lg: '48px' },
})

export function PageHead({ title }: { title: string }) {
  return (
    <header
      data-hung-head=""
      className={css({
        position: 'relative',
        maxWidth: '1440px',
        marginInline: 'auto',
        paddingTop: '20px',
        paddingInline: { base: '20px', sm: '48px' },
      })}
    >
      <div
        className={css({
          position: 'relative',
          containerType: 'inline-size',
          display: 'flex',
          alignItems: 'flex-end',
          paddingTop: '76px',
          minHeight: { base: '136px', sm: '180px', xl: '216px' },
        })}
      >
        <span aria-hidden="true" className={wire} />
        <a href="/" aria-label="Doug March, home" className={mark}>
          <BrandLockup variant="mark-only-md" mode="original" />
        </a>
        <h1 className={heading}>{title}</h1>
      </div>
      <div className={css({ height: '8px', bg: 'borderStrong' })} />
      <NavWords className={nav} />
    </header>
  )
}
