import { css } from '../../../styled-system/css'

export function BlueLine() {
  return (
    <div
      aria-hidden="true"
      className={css({ height: { base: '18px', xl: '40px' }, bg: 'borderStrong' })}
    />
  )
}
