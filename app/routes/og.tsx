import { createFileRoute } from '@tanstack/react-router'
import { css } from '../../styled-system/css'
import { BrandLockup } from '../components/BrandLockup'
import { identity } from '../content/about'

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
          display: 'grid',
          gridTemplateColumns: '320px 1fr',
          bg: 'bg',
          color: 'text',
          fontFamily: 'body',
        })}
      >
        <div
          className={css({
            bg: 'field',
            color: 'fieldInk',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: '56px',
            borderRightWidth: '1px',
            borderRightStyle: 'solid',
            borderRightColor: 'fieldBorder',
          })}
        >
          <BrandLockup variant="mark-only-md" mode="original" />
          <span
            className={css({
              fontFamily: 'display',
              fontWeight: 'bold',
              fontVariant: 'small-caps',
              letterSpacing: 'wide',
              fontSize: '30px',
              lineHeight: 'tight',
              color: 'fieldInk',
            })}
          >
            {identity.name}
          </span>
        </div>
        <div
          className={css({
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'flex-end',
            paddingBlock: '64px',
            paddingInline: '64px',
          })}
        >
          <h1
            className={css({
              fontFamily: 'display',
              fontWeight: 'bold',
              fontVariant: 'small-caps',
              letterSpacing: 'wide',
              fontSize: '104px',
              lineHeight: '0.92',
              color: 'accent',
              textAlign: 'right',
            })}
          >
            <span className={css({ display: 'block' })}>Deep in both.</span>{' '}
            <span className={css({ display: 'block' })}>Not a</span>{' '}
            <span className={css({ display: 'block' })}>generalist.</span>
          </h1>
        </div>
      </div>
    </div>
  )
}
