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
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          fontFamily: 'display',
        })}
      >
        <div
          className={css({
            bg: 'bg',
            color: 'text',
            padding: '56px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          })}
        >
          <BrandLockup variant="stacked-md" mode="original" />
          <div>
            <h1
              className={css({
                fontWeight: 'light',
                fontSize: '80px',
                lineHeight: '1',
                letterSpacing: '-0.012em',
                color: { base: 'text', _light: 'field' },
                _after: { content: '","' },
              })}
            >
              Life is really simple
            </h1>
            <div
              className={css({
                marginTop: '24px',
                fontWeight: 'bold',
                fontSize: '20px',
                letterSpacing: 'widest',
                textTransform: 'uppercase',
                color: 'accent',
              })}
            >
              Confucius
            </div>
          </div>
        </div>
        <div
          className={css({
            bg: 'field',
            color: 'fieldInk',
            padding: '56px',
            display: 'flex',
            alignItems: 'center',
          })}
        >
          <div
            className={css({
              fontWeight: 'normal',
              fontSize: '44px',
              lineHeight: '1.1',
              letterSpacing: '-0.005em',
              color: 'fieldInk',
              maxWidth: '14ch',
            })}
          >
            but men insist on making it complicated.
          </div>
        </div>
      </div>
    </div>
  )
}
