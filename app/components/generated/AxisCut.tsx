import { css } from '../../../styled-system/css'

// The diagonal axis break that crosses both bars near their feet.
export function AxisCut({ low = false }: { low?: boolean }) {
  return (
    <svg
      viewBox="0 0 100 64"
      preserveAspectRatio="none"
      aria-hidden="true"
      fill="currentColor"
      className={css({
        position: 'absolute',
        left: '0px',
        right: '0px',
        bottom: low ? '40px' : '92px',
        width: '100%',
        height: '64px',
        display: 'block',
        color: 'bg',
      })}
    >
      <path d="M0 48 L100 0 V16 L0 64Z" />
    </svg>
  )
}
