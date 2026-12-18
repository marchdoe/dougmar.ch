import { css } from '../../../styled-system/css'

export function TornEdge() {
  return (
    <span
      aria-hidden="true"
      className={css({
        display: 'block',
        height: { base: '14px', xl: '18px' },
        bg: 'field',
        clipPath:
          'polygon(0 0,100% 0,100% 40%,97% 100%,94% 30%,91% 90%,88% 20%,85% 100%,82% 40%,79% 90%,76% 10%,73% 100%,70% 30%,67% 80%,64% 20%,61% 100%,58% 40%,55% 90%,52% 10%,49% 100%,46% 30%,43% 80%,40% 20%,37% 100%,34% 40%,31% 90%,28% 10%,25% 100%,22% 30%,19% 80%,16% 20%,13% 100%,10% 40%,7% 90%,4% 10%,0 70%)',
      })}
    />
  )
}
