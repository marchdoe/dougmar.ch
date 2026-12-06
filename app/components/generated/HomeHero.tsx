import { css } from '../../../styled-system/css'
import { HeroBoard } from './HeroBoard'

export function HomeHero() {
  return (
    <div
      className={css({
        position: 'relative',
        display: { base: 'flex', lg: 'block' },
        flexDirection: 'column',
        height: { lg: 'calc(100vh - 148px)' },
        minHeight: { lg: '560px' },
      })}
    >
      <section
        aria-labelledby="clear"
        className={css({
          bg: 'field',
          color: 'fieldInk',
          paddingTop: { base: '40px', lg: '48px' },
          paddingBottom: '48px',
          paddingInline: { base: '7vw', lg: '6vw' },
          marginTop: { base: '40px', lg: '0' },
          display: 'flex',
          flexDirection: 'column',
          gap: '18px',
          justifyContent: 'flex-end',
          position: { lg: 'absolute' },
          left: { lg: '0' },
          right: { lg: '0' },
          bottom: { lg: '0' },
          height: { lg: '46vh' },
        })}
      >
        <h1
          id="clear"
          className={css({
            textStyle: 'hero',
            fontFamily: 'display',
            fontWeight: 'bold',
            fontSize: 'clamp(81px, 11vw, 160px)',
            lineHeight: '0.86',
            letterSpacing: '-0.01em',
            textTransform: 'uppercase',
            textAlign: 'left',
            color: 'fieldInk',
            marginLeft: '-0.04em',
            animation: 'settle 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
            animationDelay: '0ms',
          })}
        >
          Clear
        </h1>
        <p
          className={css({
            fontFamily: 'display',
            fontWeight: 'bold',
            fontSize: 'clamp(28px, 4vw, 48px)',
            lineHeight: '1.02',
            letterSpacing: '-0.01em',
            textTransform: 'uppercase',
            color: 'fieldInk',
            maxWidth: '18ch',
            animation: 'settle 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
            animationDelay: '80ms',
          })}
        >
          Nineteen under. Three clear.
        </p>
      </section>
      <HeroBoard />
    </div>
  )
}
