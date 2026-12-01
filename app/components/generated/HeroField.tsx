import { css } from '../../../styled-system/css'
import { HeroTexture } from './HeroTexture'
import { SignalArc } from './SignalArc'

// Deck ink is fieldInk rather than the mockup's fieldInkMuted, so it clears
// 4.5:1 on the terracotta field at the 360 deck size.
export function HeroField() {
  return (
    <section
      className={css({
        position: 'relative',
        overflow: 'hidden',
        bg: 'field',
        color: 'fieldInk',
        paddingTop: { base: '40px', lg: '72px' },
        paddingBottom: { base: '36px', lg: '56px' },
        paddingInline: { base: '5vw', lg: '6vw' },
        minHeight: '82vh',
        display: 'flex',
        flexDirection: 'column',
      })}
    >
      <HeroTexture />
      <div
        className={css({
          position: 'relative',
          zIndex: '1',
          display: 'flex',
          flexDirection: 'column',
          flex: '1',
          gap: { base: '36px', lg: '48px' },
        })}
      >
        <h1
          className={css({
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            gap: { base: '24px', lg: '34px' },
            textAlign: 'left',
          })}
        >
          <span
            className={css({
              display: 'block',
              fontFamily: 'display',
              fontWeight: 'bold',
              fontVariant: 'small-caps',
              fontSize: { base: '54px', lg: '120px', xl: '144px' },
              lineHeight: '0.9',
              letterSpacing: { base: '0.01em', lg: '0.015em' },
              color: 'fieldInk',
              animation: 'settle 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
              animationDelay: '0ms',
            })}
          >
            Buildable
          </span>{' '}
          <span
            className={css({
              display: 'block',
              alignSelf: { base: 'flex-start', lg: 'flex-end' },
              maxWidth: { base: '26ch', lg: '30ch' },
              marginRight: { base: '0', lg: '4vw' },
              fontFamily: 'body',
              fontWeight: 'normal',
              fontSize: 'xl',
              lineHeight: 'snug',
              color: 'fieldInk',
              animation: 'settle 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
              animationDelay: '80ms',
            })}
          >
            before the first line of code. <b className={css({ fontWeight: 'bold' })}>Faithful</b>{' '}
            after the last.
          </span>
        </h1>
        <SignalArc />
      </div>
    </section>
  )
}
