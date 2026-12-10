import { createFileRoute } from '@tanstack/react-router'
import { css } from '../../styled-system/css'
import { BrandLockup } from '../components/BrandLockup'
import { HeroPhrase } from '../components/generated/HeroPhrase'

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
          boxSizing: 'border-box',
          bg: 'field',
          color: 'fieldInk',
          padding: '64px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
        })}
      >
        <div className={css({ color: 'fieldInk' })}>
          <BrandLockup variant="stacked-md" mode="original" roleLine />
        </div>
        <h1
          className={css({
            fontFamily: 'display',
            fontWeight: 'normal',
            textTransform: 'uppercase',
            textAlign: 'left',
            fontSize: '84px',
            lineHeight: '0.95',
            letterSpacing: '0.01em',
            color: 'fieldInk',
            maxWidth: '1072px',
          })}
        >
          <HeroPhrase />
        </h1>
      </div>
    </div>
  )
}
