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
          width: '1200px',
          height: '630px',
          flexShrink: '0',
          bg: 'bg',
          padding: '64px',
          display: 'grid',
          gridTemplateRows: 'auto 1fr',
          rowGap: '24px',
          color: 'text',
        })}
      >
        <div className={css({ color: 'text' })}>
          <BrandLockup variant="horizontal-md" mode="original" />
        </div>
        <div
          className={css({
            display: 'grid',
            gridTemplateColumns: '300px 1fr',
            columnGap: '48px',
            alignItems: 'center',
          })}
        >
          <div
            aria-hidden="true"
            className={css({
              fontFamily: 'display',
              fontStyle: 'italic',
              fontWeight: 'light',
              fontSize: '340px',
              lineHeight: '0.86',
              letterSpacing: '-0.02em',
              color: 'accent',
              WebkitTextFillColor: 'transparent',
              WebkitTextStroke: '6px currentColor',
              textAlign: 'center',
            })}
          >
            4
          </div>
          <h1
            className={css({
              fontFamily: 'display',
              fontStyle: 'italic',
              fontWeight: 'light',
              fontSize: '64px',
              lineHeight: '1.08',
              letterSpacing: '-0.01em',
              color: 'text',
              maxWidth: '660px',
              textAlign: 'left',
            })}
          >
            Four holes in one. The scorecard is the first experiment.
          </h1>
        </div>
      </div>
    </div>
  )
}
