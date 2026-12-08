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
        zIndex: 9999,
        bg: 'bg',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      })}
    >
      <div
        className={css({
          width: '1200px',
          height: '630px',
          flexShrink: 0,
          bg: 'bg',
          color: 'text',
          padding: '64px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '5',
          textAlign: 'center',
        })}
      >
        <BrandLockup variant="stacked-lg" mode="single-color" color="text" />
        <h1
          className={css({
            fontFamily: 'display',
            fontWeight: 'normal',
            fontSize: '54px',
            lineHeight: 'tight',
            textTransform: 'lowercase',
            color: 'text',
            maxWidth: '1000px',
          })}
        >
          Normality is a paved road: It's comfortable to walk, but no flowers grow on it.
        </h1>
        <span
          aria-hidden="true"
          className={css({
            display: 'block',
            width: '14px',
            height: '14px',
            borderRadius: 'full',
            bg: 'accent',
          })}
        />
        <span
          className={css({
            fontFamily: 'display',
            fontWeight: 'bold',
            fontVariant: 'small-caps',
            textTransform: 'lowercase',
            letterSpacing: 'wide',
            fontSize: '26px',
            color: 'accent',
          })}
        >
          Vincent van Gogh
        </span>
      </div>
    </div>
  )
}
