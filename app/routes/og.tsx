import { createFileRoute } from '@tanstack/react-router'
import { css } from '../../styled-system/css'
import { BrandLockup } from '../components/BrandLockup'

export const Route = createFileRoute('/og')({ component: OgCard })

const deck = css({
  display: 'block',
  fontFamily: 'display',
  textTransform: 'uppercase',
  fontSize: '60px',
  lineHeight: '0.98',
  letterSpacing: '0.01em',
})

function OgCard() {
  return (
    <div
      className={css({
        position: 'fixed',
        inset: '0',
        zIndex: '9999',
        bg: 'bg',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      })}
    >
      <div
        className={css({
          boxSizing: 'border-box',
          position: 'relative',
          width: '1200px',
          height: '630px',
          flexShrink: '0',
          bg: 'bg',
          color: 'text',
          paddingTop: '64px',
          paddingInline: '72px',
          paddingBottom: '64px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'stretch',
        })}
      >
        <div className={css({ alignSelf: 'flex-start' })}>
          <BrandLockup variant="mark-only-md" mode="original" />
        </div>
        <h1 className={css({ margin: '0', textAlign: 'right', fontWeight: 'normal' })}>
          <span className={`${deck} ${css({ color: 'textFaint' })}`}>Pistons</span>
          <span className={`${deck} ${css({ color: 'textMuted' })}`}>By</span>
          <span
            className={css({
              display: 'block',
              fontFamily: 'display',
              textTransform: 'uppercase',
              color: 'text',
              fontSize: '140px',
              lineHeight: '0.9',
              letterSpacing: '-0.015em',
            })}
          >
            Seventeen
          </span>
        </h1>
      </div>
    </div>
  )
}
