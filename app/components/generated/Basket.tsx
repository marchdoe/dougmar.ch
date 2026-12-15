import { css } from '../../../styled-system/css'

const board = css({
  position: 'absolute',
  left: '50%',
  top: 'calc(4 * var(--ft) - 4px)',
  width: 'calc(6 * var(--ft))',
  height: '4px',
  marginLeft: 'calc(-3 * var(--ft))',
  bg: 'fieldInk',
})

const rim = css({
  position: 'absolute',
  left: '50%',
  top: 'calc(4.35 * var(--ft))',
  width: 'calc(1.8 * var(--ft))',
  height: 'calc(1.8 * var(--ft))',
  marginLeft: 'calc(-0.9 * var(--ft))',
  border: 'var(--line) solid',
  borderColor: 'fieldInk',
  borderRadius: '50%',
})

export function Basket() {
  return (
    <>
      <i aria-hidden="true" className={board} />
      <i aria-hidden="true" className={rim} />
    </>
  )
}
