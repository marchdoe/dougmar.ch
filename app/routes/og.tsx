import { createFileRoute } from '@tanstack/react-router'
import { css } from '../../styled-system/css'
import { BrandLockup } from '../components/BrandLockup'
import { identity } from '../content/about'

export const Route = createFileRoute('/og')({ component: OgCard })

const word = css({ display: 'block' })

function OgCard() {
  const words = identity.name.split(' ')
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
          paddingBlock: '56px',
          paddingInline: '64px',
          boxSizing: 'border-box',
        })}
      >
        <div
          className={css({
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: '24px',
          })}
        >
          <div
            className={css({
              bg: 'surface',
              border: '1px solid',
              borderColor: 'borderStrong',
              paddingBlock: '12px',
              paddingInline: '16px',
              color: 'text',
            })}
          >
            <BrandLockup variant="mark-only-md" mode="original" roleLine />
          </div>
          <div className={css({ textAlign: 'right' })}>
            <span
              className={css({
                display: 'block',
                fontFamily: 'body',
                fontSize: '18px',
                fontWeight: 'bold',
                letterSpacing: 'wider',
                textTransform: 'uppercase',
                color: 'accent',
              })}
            >
              Late Final
            </span>
            <span
              className={css({
                display: 'block',
                fontFamily: 'body',
                fontSize: '16px',
                fontWeight: 'bold',
                letterSpacing: 'wider',
                textTransform: 'uppercase',
                color: 'textFaint',
                marginTop: '6px',
              })}
            >
              Wed., December 23, 2026
            </span>
          </div>
        </div>
        <div
          className={css({
            borderTop: '4px solid',
            borderTopColor: 'borderStrong',
            paddingTop: '18px',
          })}
        >
          <h1
            className={css({
              fontFamily: 'display',
              fontWeight: 'bold',
              fontSize: '140px',
              lineHeight: '0.86',
              letterSpacing: 'tight',
              color: 'text',
            })}
          >
            {words.map((w) => (
              <span key={w} className={word}>
                {w}
              </span>
            ))}
          </h1>
        </div>
      </div>
    </div>
  )
}
