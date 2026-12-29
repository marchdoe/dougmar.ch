import { css } from '../../../styled-system/css'
import { BrandLockup } from '../BrandLockup'

/**
 * The mark as the umbrella's cap. The offset centres the mark's white disc,
 * not its full box, because the club runs out past the disc on the right.
 */
export function HubMark() {
  return (
    <span
      className={css({
        position: 'absolute',
        inset: '0',
        display: 'block',
        borderRadius: '50%',
        bg: 'field',
      })}
    >
      <span
        className={css({
          position: 'absolute',
          left: '50%',
          top: '50%',
          display: 'flex',
          width: 'max-content',
          transform: 'translate(-42.1%, -49.9%)',
        })}
      >
        <BrandLockup variant="mark-only-md" mode="original" />
      </span>
    </span>
  )
}
