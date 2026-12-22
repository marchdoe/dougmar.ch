import { createFileRoute } from '@tanstack/react-router'
import { css } from '../../styled-system/css'
import { BrandLockup } from '../components/BrandLockup'
import { identity } from '../content/about'

export const Route = createFileRoute('/og')({ component: OgCard })

const word = css({ display: 'block' })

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
          color: 'text',
          fontFamily: 'body',
        })}
      >
        <div className={css({ position: 'absolute', top: '56px', right: '64px' })}>
          <BrandLockup variant="mark-only-md" mode="original" />
        </div>
        <div
          className={css({
            position: 'absolute',
            left: '72px',
            top: '64px',
            bottom: '72px',
            width: '620px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '16px',
          })}
        >
          <div
            className={css({
              fontSize: '18px',
              lineHeight: '1.3',
              fontWeight: 'bold',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: 'textMuted',
            })}
          >
            Depth chart, Tue 22 Dec 2026
          </div>
          <h1
            className={css({
              fontFamily: 'display',
              fontWeight: 'bold',
              fontSize: '112px',
              lineHeight: '0.92',
              letterSpacing: '-0.015em',
              color: 'text',
            })}
          >
            <span className={word}>Doug</span>
            <span className={word}>March</span>
          </h1>
          <div
            className={css({
              fontSize: '18px',
              lineHeight: '1.3',
              fontWeight: 'bold',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: 'textMuted',
            })}
          >
            {identity.role}
          </div>
        </div>
        <div
          className={css({
            position: 'absolute',
            right: '64px',
            bottom: '64px',
            bg: 'field',
            color: 'fieldInk',
            paddingTop: '22px',
            paddingBottom: '22px',
            paddingInline: '28px',
          })}
        >
          <div
            className={css({
              fontSize: '18px',
              fontWeight: 'bold',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: 'fieldInkMuted',
            })}
          >
            Lions, final
          </div>
          <div
            className={css({
              fontFamily: 'display',
              fontWeight: 'bold',
              fontSize: '96px',
              lineHeight: '0.95',
              letterSpacing: '-0.03em',
              whiteSpace: 'nowrap',
              marginTop: '8px',
            })}
          >
            27–24
          </div>
        </div>
      </div>
    </div>
  )
}
