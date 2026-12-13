import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'

export function AboutIntro() {
  return (
    <header>
      <h1
        className={css({
          textStyle: '4xl',
          fontFamily: 'display',
          fontWeight: 'bold',
          fontVariationSettings: "'wdth' 118",
          color: 'text',
        })}
      >
        About
      </h1>
      <p
        className={css({
          marginTop: '24px',
          fontSize: '24px',
          lineHeight: '1.4',
          maxWidth: '40ch',
          color: 'text',
        })}
      >
        {identity.statement}
      </p>
    </header>
  )
}
