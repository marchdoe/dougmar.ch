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
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          paddingBlock: '64px',
          paddingInline: '80px',
          boxSizing: 'border-box',
        })}
      >
        <BrandLockup variant="stacked-lg" mode="original" />
        <div>
          <div
            className={css({
              fontFamily: 'display',
              fontStyle: 'italic',
              fontWeight: 'normal',
              fontSize: '64px',
              lineHeight: '1.05',
              letterSpacing: '-0.01em',
              color: 'text',
            })}
          >
            <span className={css({ display: 'block' })}>I love fools' experiments.</span>
            <span className={css({ display: 'block' })}>I am always making them.</span>
          </div>
          <div
            className={css({
              marginTop: '4',
              textStyle: 'xs',
              fontWeight: 'bold',
              letterSpacing: 'widest',
              textTransform: 'uppercase',
              color: 'accent',
            })}
          >
            Charles Darwin
          </div>
        </div>
      </div>
    </div>
  )
}
