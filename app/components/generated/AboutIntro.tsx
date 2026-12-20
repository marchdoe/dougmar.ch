import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'

export function AboutIntro() {
  return (
    <section
      className={css({
        bg: 'bg',
        color: 'text',
        paddingInline: { base: '20px', sm: '40px', lg: '64px' },
        paddingBottom: { base: '56px', lg: '96px' },
      })}
    >
      <h1
        className={css({
          fontFamily: 'display',
          textStyle: '4xl',
          fontWeight: 'light',
          marginTop: '36px',
          animation: 'rise 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
          animationDelay: '0ms',
        })}
      >
        About
      </h1>
      <p
        className={css({
          marginTop: { base: '24px', lg: '40px' },
          fontFamily: 'display',
          fontWeight: 'light',
          fontSize: { base: '20px', sm: '24px' },
          lineHeight: '1.4',
          maxWidth: '34em',
          color: 'text',
          animation: 'rise 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
          animationDelay: '80ms',
        })}
      >
        {identity.statement}
      </p>
    </section>
  )
}
