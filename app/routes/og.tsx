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
        bg: 'field',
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
          <BrandLockup variant="horizontal-md" mode="original" />
        </div>
        <h1
          className={css({
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            gap: '24px',
          })}
        >
          <span
            className={css({
              display: 'block',
              fontFamily: 'display',
              fontWeight: 'bold',
              fontVariant: 'small-caps',
              fontSize: '150px',
              lineHeight: '0.9',
              letterSpacing: '0.015em',
              color: 'fieldInk',
            })}
          >
            Buildable
          </span>{' '}
          <span
            className={css({
              display: 'block',
              maxWidth: '900px',
              fontFamily: 'body',
              fontWeight: 'normal',
              fontSize: '40px',
              lineHeight: '1.2',
              color: 'fieldInk',
            })}
          >
            before the first line of code. <b className={css({ fontWeight: 'bold' })}>Faithful</b>{' '}
            after the last.
          </span>
        </h1>
      </div>
    </div>
  )
}
