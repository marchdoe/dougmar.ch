import { css } from '../../../styled-system/css'
import { GlowFigure } from './GlowFigure'
import { PageMark } from './PageMark'
import { SignalRail } from './SignalRail'

export function HomeHero() {
  return (
    <section
      className={css({
        position: 'relative',
        display: 'grid',
        gridTemplateColumns: { base: '1fr', lg: 'minmax(240px, 0.9fr) minmax(0, 1.7fr)' },
        minHeight: { lg: '86vh' },
        overflow: 'hidden',
        bg: 'bg',
      })}
    >
      <PageMark />
      <div
        className={css({
          position: 'relative',
          paddingTop: 'clamp(96px, 12vw, 140px)',
          paddingBottom: 'clamp(40px, 6vw, 72px)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          minHeight: { base: '70vh', lg: '86vh' },
          overflow: 'hidden',
        })}
      >
        <div
          className={css({
            marginTop: 'auto',
            paddingLeft: 'clamp(24px, 6vw, 112px)',
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-end',
            textAlign: 'right',
          })}
        >
          <div
            className={css({
              textStyle: { base: 'sm', xl: 'md' },
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'textFaint',
              marginBottom: 'clamp(8px, 1.5vw, 16px)',
              paddingRight: 'clamp(24px, 6vw, 112px)',
              animation: 'wipe 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
              animationDelay: '80ms',
            })}
          >
            Daylight today · 07:18 → 16:43
          </div>
          <GlowFigure>9:25</GlowFigure>
          <div
            className={css({
              fontFamily: 'body',
              textStyle: { base: 'sm', xl: 'md' },
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'accent',
              marginTop: 'clamp(10px, 1.5vw, 18px)',
              paddingRight: 'clamp(24px, 6vw, 112px)',
              animation: 'wipe 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
              animationDelay: '240ms',
            })}
          >
            hours of daylight
          </div>
          <h1
            className={css({
              fontFamily: 'body',
              textStyle: '3xl',
              fontWeight: 'normal',
              textTransform: 'lowercase',
              color: 'text',
              textAlign: 'right',
              marginTop: 'clamp(28px, 5vw, 48px)',
              maxWidth: '16ch',
              alignSelf: 'flex-end',
              paddingRight: 'clamp(24px, 6vw, 112px)',
              animation: 'wipe 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
              animationDelay: '0ms',
            })}
          >
            Nine hours of light. I use all of them.
          </h1>
        </div>
      </div>
      <SignalRail />
    </section>
  )
}
