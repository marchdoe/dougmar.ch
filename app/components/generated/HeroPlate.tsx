import { css } from '../../../styled-system/css'
import { Plate } from './Plate'

export function HeroPlate() {
  return (
    <section
      className={css({
        position: 'relative',
        bg: 'bg',
        paddingTop: 'clamp(40px, 7vh, 88px)',
        paddingBottom: 'clamp(40px, 8vh, 96px)',
        paddingInline: 'clamp(24px, 6vw, 112px)',
      })}
    >
      <Plate label="Specimen No. 01" attribution="Charles Darwin">
        {/* mockup min is 44px; 36px floor keeps "experiments." whole inside the 360 plate */}
        <h1
          className={css({
            fontFamily: 'display',
            fontStyle: 'italic',
            fontWeight: 'normal',
            fontSize: 'clamp(36px, 8vw, 96px)',
            lineHeight: '1.02',
            letterSpacing: '-0.01em',
            textAlign: 'center',
            textWrap: 'balance',
            color: 'text',
            maxWidth: { xl: '16ch' },
            marginInline: 'auto',
            animation: 'rise 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
            animationDelay: '0ms',
          })}
        >
          I love fools' experiments.
        </h1>
        <p
          className={css({
            marginTop: 'clamp(22px, 4vh, 40px)',
            marginInline: 'auto',
            maxWidth: '46ch',
            textAlign: 'center',
            fontFamily: 'display',
            fontSize: 'clamp(18px, 2.4vw, 27px)',
            lineHeight: '1.4',
            color: 'textMuted',
            animation: 'rise 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
            animationDelay: '80ms',
          })}
        >
          Below, the working shelf: a golf app that tracks a round in real time, a weekend build
          that charted presidential mentions before New Hampshire, a scanner that ranked Twitter's
          biggest potty mouths. Some{' '}
          <em className={css({ color: 'accentAlt', fontStyle: 'italic' })}>
            shipped and made the press
          </em>
          .
        </p>
      </Plate>
    </section>
  )
}
