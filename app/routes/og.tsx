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
          position: 'relative',
          width: '1200px',
          height: '630px',
          flexShrink: '0',
          bg: 'bg',
          paddingBlock: '80px',
          paddingInline: '80px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          color: 'text',
        })}
      >
        <div className={css({ lineHeight: '0' })}>
          <BrandLockup variant="mark-only-md" mode="original" />
        </div>
        <div
          className={css({
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-end',
            textAlign: 'right',
            gap: '5',
          })}
        >
          <div
            className={css({
              fontFamily: 'display',
              fontSize: '150px',
              fontWeight: 'normal',
              lineHeight: '0.85',
              letterSpacing: '0.02em',
              color: 'transparent',
              WebkitTextStroke: '2.5px {colors.accentAlt}',
              filter:
                'drop-shadow(0 0 10px color-mix(in srgb, {colors.accentAlt} 80%, transparent)) drop-shadow(0 0 30px color-mix(in srgb, {colors.accent} 60%, transparent))',
            })}
          >
            9:25
          </div>
          <h1
            className={css({
              fontFamily: 'display',
              fontSize: '84px',
              fontWeight: 'normal',
              lineHeight: '0.98',
              letterSpacing: '0.01em',
              textTransform: 'lowercase',
              color: 'text',
              maxWidth: '1040px',
            })}
          >
            Nine hours of light. I use all of them.
          </h1>
        </div>
      </div>
    </div>
  )
}
