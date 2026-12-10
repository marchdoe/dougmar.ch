import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'

export function AboutIntro() {
  return (
    <section>
      <div
        className={css({
          fontSize: '12px',
          fontWeight: 'bold',
          textTransform: 'uppercase',
          letterSpacing: '0.14em',
          color: 'accent',
          marginBottom: '14px',
        })}
      >
        About
      </div>
      <h1
        className={css({
          fontFamily: 'body',
          fontWeight: 'normal',
          fontSize: { base: 'lede', lg: 'lg' },
          lineHeight: '1.5',
          maxWidth: '46ch',
          color: 'text',
          textAlign: 'left',
        })}
      >
        {identity.statement}
      </h1>
    </section>
  )
}
