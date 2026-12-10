import { css } from '../../../styled-system/css'
import { NavRow } from './NavRow'

export function HeroCenter() {
  return (
    <div
      className={css({
        paddingTop: '40px',
        paddingBottom: '48px',
        paddingInline: 'clamp(24px, 6vw, 112px)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        gridColumn: { lg: '2' },
        gridRow: { lg: '1' },
      })}
    >
      <div
        aria-hidden="true"
        className={css({
          fontFamily: 'display',
          fontStyle: 'italic',
          fontWeight: 'light',
          fontSize: 'clamp(84px, 15vw, 160px)',
          lineHeight: '0.86',
          letterSpacing: '-0.02em',
          color: 'accent',
          WebkitTextFillColor: 'transparent',
          WebkitTextStroke: { base: '3px currentColor', lg: '4px currentColor' },
          marginBottom: '20px',
          animation: 'settle 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
          animationDelay: '80ms',
        })}
      >
        4
      </div>
      <h1
        className={css({
          fontFamily: 'display',
          fontStyle: 'italic',
          fontWeight: 'light',
          fontSize: 'clamp(22px, 2.7vw, 33px)',
          lineHeight: '1.12',
          letterSpacing: '-0.01em',
          color: 'text',
          maxWidth: '21ch',
          textAlign: 'justify',
          textAlignLast: 'justify',
          marginInline: 'auto',
          animation: 'settle 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
          animationDelay: '0ms',
        })}
      >
        Four holes in one. The scorecard is the first experiment.
      </h1>
      <div
        className={css({
          marginTop: '22px',
          textStyle: 'xs',
          lineHeight: '1.5',
          color: 'textFaint',
          letterSpacing: '0.01em',
          maxWidth: '34ch',
          animation: 'settle 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
          animationDelay: '160ms',
        })}
      >
        Aldie, Virginia. 43°F, partly cloudy. 9h 19m of daylight.
      </div>
      <NavRow />
    </div>
  )
}
