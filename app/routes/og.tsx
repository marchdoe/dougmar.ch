import { createFileRoute } from '@tanstack/react-router'
import { css } from '../../styled-system/css'
import { BrandLockup } from '../components/BrandLockup'

export const Route = createFileRoute('/og')({ component: OgCard })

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
          position: 'relative',
          width: '1200px',
          height: '630px',
          flexShrink: '0',
          bg: 'bg',
          color: 'text',
          fontFamily: 'body',
        })}
      >
        <div
          className={css({
            position: 'absolute',
            top: '64px',
            left: '72px',
            fontSize: '16px',
            lineHeight: '1.35',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            fontWeight: '500',
            color: 'textMuted',
          })}
        >
          Aldie, Virginia
          <br />
          27.2°F, partly cloudy
        </div>
        <div className={css({ position: 'absolute', top: '64px', right: '72px' })}>
          <BrandLockup variant="mark-only-md" mode="original" />
        </div>
        <div
          aria-hidden="true"
          className={css({
            position: 'absolute',
            left: '72px',
            right: '72px',
            top: '232px',
            height: '36px',
            border: '2px solid',
            borderColor: 'borderStrong',
            borderRadius: '999px',
          })}
        />
        <div
          aria-hidden="true"
          className={css({
            position: 'absolute',
            left: '84px',
            top: '245px',
            width: '420px',
            height: '10px',
            bg: 'accent',
          })}
        />
        <h1
          className={css({
            position: 'absolute',
            left: '72px',
            bottom: '80px',
            fontFamily: 'display',
            fontWeight: 'light',
            fontSize: '168px',
            lineHeight: '0.9',
            letterSpacing: '-0.025em',
            whiteSpace: 'nowrap',
            color: 'text',
          })}
        >
          Doug March
        </h1>
      </div>
    </div>
  )
}
