import { createFileRoute } from '@tanstack/react-router'
import { css } from '../../styled-system/css'
import { BrandLockup } from '../components/BrandLockup'
import { Dim } from '../components/generated/Dim'
import { identity } from '../content/about'

export const Route = createFileRoute('/og')({ component: OgCard })

const crop = css({ position: 'absolute', width: '14px', height: '14px' })

function OgCard() {
  return (
    <div
      className={css({
        position: 'fixed',
        inset: '0px',
        zIndex: 9999,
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
          flex: 'none',
          width: '1200px',
          height: '630px',
          bg: 'bg',
          color: 'text',
          fontFamily: 'body',
          paddingInline: '72px',
          paddingBlock: '64px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        })}
      >
        <span
          aria-hidden="true"
          className={`${crop} ${css({ top: '32px', left: '32px', borderTop: '1.5px solid', borderTopColor: 'borderStrong', borderLeft: '1.5px solid', borderLeftColor: 'borderStrong' })}`}
        />
        <span
          aria-hidden="true"
          className={`${crop} ${css({ top: '32px', right: '32px', borderTop: '1.5px solid', borderTopColor: 'borderStrong', borderRight: '1.5px solid', borderRightColor: 'borderStrong' })}`}
        />
        <span
          aria-hidden="true"
          className={`${crop} ${css({ bottom: '32px', left: '32px', borderBottom: '1.5px solid', borderBottomColor: 'borderStrong', borderLeft: '1.5px solid', borderLeftColor: 'borderStrong' })}`}
        />
        <span
          aria-hidden="true"
          className={`${crop} ${css({ bottom: '32px', right: '32px', borderBottom: '1.5px solid', borderBottomColor: 'borderStrong', borderRight: '1.5px solid', borderRightColor: 'borderStrong' })}`}
        />
        <div
          className={css({
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
          })}
        >
          <BrandLockup variant="mark-only-md" mode="original" />
          <span
            className={css({
              fontFamily: 'display',
              fontSize: '16px',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              color: 'accent',
            })}
          >
            Proof 1, for review
          </span>
        </div>
        <div className={css({ display: 'flex', alignItems: 'flex-end', gap: '24px' })}>
          <div className={css({ display: 'inline-block' })}>
            <Dim>h1, Space Mono Bold</Dim>
            <h1
              className={css({
                margin: '0px',
                fontFamily: 'display',
                fontWeight: 'bold',
                fontSize: '128px',
                lineHeight: '0.92',
                letterSpacing: '-0.04em',
                color: 'text',
                whiteSpace: 'nowrap',
              })}
            >
              {identity.name}
            </h1>
          </div>
          <span
            aria-hidden="true"
            className={css({
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flex: 'none',
              width: '128px',
              height: '128px',
              marginLeft: 'auto',
              marginRight: '8px',
              marginBottom: '8px',
              border: '3px solid',
              borderColor: 'accent',
              borderRadius: '50%',
              color: 'accent',
              fontFamily: 'display',
              fontWeight: 'bold',
              fontSize: '46px',
              transform: 'rotate(-10deg)',
            })}
          >
            OK
          </span>
        </div>
      </div>
    </div>
  )
}
