import { createFileRoute } from '@tanstack/react-router'
import { css } from '../../styled-system/css'
import { BrandLockup } from '../components/BrandLockup'

export const Route = createFileRoute('/og')({ component: OgCard })

const line = css({ display: 'block' })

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
          display: 'flex',
          flexDirection: 'column',
        })}
      >
        <div
          className={css({
            height: '190px',
            paddingTop: '56px',
            paddingInline: '64px',
            color: 'text',
          })}
        >
          <BrandLockup variant="horizontal-md" mode="original" />
        </div>
        <div
          className={css({
            flex: '1',
            bg: 'field',
            color: 'fieldInk',
            paddingInline: '64px',
            paddingBlock: '56px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
          })}
        >
          <h1
            className={css({
              fontFamily: 'display',
              fontWeight: 'bold',
              fontSize: '92px',
              lineHeight: '0.94',
              letterSpacing: '-0.01em',
              textTransform: 'uppercase',
              color: 'fieldInk',
            })}
          >
            <span className={line}>Nineteen under.</span>
            <span className={line}>Three clear.</span>
          </h1>
        </div>
      </div>
    </div>
  )
}
