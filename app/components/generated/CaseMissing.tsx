import { css } from '../../../styled-system/css'
import { Dim } from './Dim'

export function CaseMissing() {
  return (
    <section className={css({ marginTop: { base: '28px', md: '32px' } })}>
      <div className={css({ display: 'inline-block', maxWidth: '100%' })}>
        <Dim>h1, Space Mono Bold</Dim>
        <h1
          className={css({
            margin: '0px',
            fontFamily: 'display',
            fontWeight: 'bold',
            fontSize: { base: '3xl', xl: '4xl' },
            lineHeight: '1',
            letterSpacing: '-0.04em',
          })}
        >
          Not found
        </h1>
      </div>
      <p
        className={css({
          marginTop: '20px',
          marginBottom: '0px',
          fontSize: 'base',
          maxWidth: '50ch',
        })}
      >
        No project goes by that name. The full list is on the{' '}
        <a href="/work" className={css({ color: 'accent' })}>
          work index
        </a>
        .
      </p>
    </section>
  )
}
