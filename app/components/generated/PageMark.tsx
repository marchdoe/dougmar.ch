import { css } from '../../../styled-system/css'
import { BrandLockup } from '../BrandLockup'

export function PageMark() {
  return (
    <a
      href="/"
      aria-label="Doug March, home"
      className={css({
        position: 'absolute',
        top: 'clamp(20px, 3vw, 40px)',
        left: 'clamp(24px, 6vw, 112px)',
        zIndex: 3,
        lineHeight: '0',
        color: 'text',
      })}
    >
      <BrandLockup variant="mark-only-md" mode="original" />
    </a>
  )
}
