import { css } from '../../../styled-system/css'
import { BallMark } from './BallMark'

const circle = css({
  position: { xl: 'absolute' },
  zIndex: { xl: '1' },
  left: { xl: '50%' },
  top: { xl: 'calc(19 * var(--ft))' },
  width: 'calc(12 * var(--ft))',
  height: 'calc(6 * var(--ft))',
  marginLeft: { base: 'auto', xl: 'calc(-6 * var(--ft))' },
  marginRight: { base: 'auto', xl: '0' },
  bg: 'field',
  borderLeft: 'var(--line) solid',
  borderLeftColor: 'border',
  borderRight: 'var(--line) solid',
  borderRightColor: 'border',
  borderBottom: 'var(--line) solid',
  borderBottomColor: 'border',
  borderBottomLeftRadius: 'calc(6 * var(--ft))',
  borderBottomRightRadius: 'calc(6 * var(--ft))',
})

export function FreeThrowCircle() {
  return (
    <div className={circle}>
      <BallMark />
    </div>
  )
}
