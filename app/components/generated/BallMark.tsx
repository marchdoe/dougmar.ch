import { css } from '../../../styled-system/css'
import { BrandLockup } from '../BrandLockup'

// The mark is the ball. The shift centres its disc, not the whole drawing,
// on the middle of the free throw circle.
const spot = css({
  display: 'block',
  position: 'relative',
  left: '50%',
  top: 'calc((100% - 56px) * 0.42)',
  width: 'max-content',
  transform: 'translateX(-42.1%)',
})

export function BallMark() {
  return (
    <a href="/" aria-label="Doug March, home" className={spot}>
      <BrandLockup variant="mark-only-md" mode="original" />
    </a>
  )
}
