import { css } from '../../../styled-system/css'

export function HeroPhrase() {
  return (
    <>
      {'Client work pays the bills. '}
      <span className={css({ color: 'fieldInkMuted' })}>{"The experiments are why I'm here."}</span>
    </>
  )
}
