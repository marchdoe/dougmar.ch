import { css } from '../../../styled-system/css'

const arc = css({
  display: 'block',
  width: '100%',
  height: 'auto',
  marginTop: '-1px',
})

const line = css({ stroke: 'border', strokeWidth: 'var(--line)' })

export function ThreePointLine() {
  return (
    <svg className={arc} viewBox="0 0 360 58" aria-hidden="true">
      <path d="M0 0V10A380 380 0 0 0 360 10V0Z" className={css({ fill: 'surface' })} />
      <path
        d="M0 10A380 380 0 0 0 360 10"
        fill="none"
        vectorEffect="non-scaling-stroke"
        className={line}
      />
    </svg>
  )
}
