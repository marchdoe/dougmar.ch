import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'
import { BrandLockup } from '../BrandLockup'
import { ScorePlate } from './ScorePlate'

const deck = css({
  display: 'block',
  fontFamily: 'display',
  textTransform: 'uppercase',
  fontSize: 'clamp(26px, 7.5vw, 52px)',
  lineHeight: '0.98',
  letterSpacing: '0.01em',
})

export function HomeHero() {
  return (
    <header
      className={css({
        position: 'relative',
        minHeight: { base: '100vh', lg: '92vh' },
        bg: 'bg',
        display: { base: 'flex', lg: 'block' },
        flexDirection: 'column',
        paddingTop: { base: '28px', lg: '40px' },
        paddingInline: { base: '5vw', lg: '6vw' },
        paddingBottom: { base: '44px', lg: '72px' },
        overflow: 'hidden',
      })}
    >
      <div
        className={css({
          marginBottom: { base: '20px', lg: '0' },
          position: { base: 'static', lg: 'absolute' },
          top: { lg: '40px' },
          left: { lg: '6vw' },
        })}
      >
        <a
          href="/"
          aria-label={`${identity.name}, home`}
          className={css({ display: 'inline-block' })}
        >
          <BrandLockup variant="mark-only-md" mode="original" />
        </a>
      </div>
      <h1
        className={css({
          margin: '0',
          textAlign: 'right',
          alignSelf: 'stretch',
          fontWeight: 'normal',
          position: { base: 'static', lg: 'absolute' },
          right: { lg: '6vw' },
          bottom: { lg: '150px' },
          animation: 'wipe 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
          animationDelay: '0ms',
        })}
      >
        <span className={`${deck} ${css({ color: 'textFaint' })}`}>Pistons</span>
        <span className={`${deck} ${css({ color: 'textMuted' })}`}>By</span>
        <span
          className={css({
            display: 'block',
            fontFamily: 'display',
            textTransform: 'uppercase',
            color: 'text',
            fontSize: { base: 'clamp(44px, 13vw, 72px)', lg: 'clamp(72px, 12vw, 160px)' },
            lineHeight: '0.9',
            letterSpacing: '-0.015em',
            marginTop: '0.02em',
          })}
        >
          Seventeen
        </span>
      </h1>
      <ScorePlate />
      <p
        className={css({
          textAlign: 'right',
          marginTop: { base: '20px', lg: '0' },
          marginBottom: '0',
          fontSize: 'clamp(17px, 2.4vw, 22px)',
          color: 'textMuted',
          position: { base: 'static', lg: 'absolute' },
          right: { lg: '6vw' },
          bottom: { lg: '90px' },
          animation: 'wipe 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
          animationDelay: '80ms',
        })}
      >
        Said flat, the way a score is said.{' '}
        <b className={css({ color: 'text', fontWeight: 'bold' })}>Final: 110–93.</b>
      </p>
    </header>
  )
}
