import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'

export function AboutHeader() {
  return (
    <section
      aria-labelledby="about-statement"
      className={css({
        bg: 'field',
        color: 'fieldInk',
        marginTop: '40px',
        paddingBlock: '48px',
        paddingInline: { base: '7vw', lg: '6vw' },
        display: 'flex',
        flexDirection: 'column',
        gap: '18px',
      })}
    >
      <div
        className={css({
          fontFamily: 'display',
          fontSize: '2xs',
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          color: 'fieldInkMuted',
        })}
      >
        About · {identity.name}
      </div>
      {/* The statement runs past 300 characters, so it sits on the fixed lg step, under the 48px prose ceiling. */}
      <h1
        id="about-statement"
        className={css({
          textStyle: 'lg',
          fontFamily: 'display',
          fontWeight: 'bold',
          lineHeight: '1.3',
          color: 'fieldInk',
          maxWidth: '48ch',
          animation: 'settle 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
          animationDelay: '0ms',
        })}
      >
        {identity.statement}
      </h1>
    </section>
  )
}
