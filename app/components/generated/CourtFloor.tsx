import { css } from '../../../styled-system/css'

const floor = css({
  display: { base: 'none', xl: 'block' },
  position: 'absolute',
  inset: '0',
  width: '100%',
  height: '100%',
})

export function CourtFloor() {
  return (
    <svg className={floor} viewBox="0 0 50 47" aria-hidden="true">
      <path d="M3 0V14.2A23.75 23.75 0 0 0 47 14.2V0Z" className={css({ fill: 'surface' })} />
      <path
        d="M3 0V14.2A23.75 23.75 0 0 0 47 14.2V0"
        fill="none"
        strokeWidth="0.15"
        className={css({ stroke: 'border' })}
      />
    </svg>
  )
}
