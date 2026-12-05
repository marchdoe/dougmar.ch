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
          bg: 'field',
          color: 'fieldInk',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          paddingTop: '64px',
          paddingBottom: '72px',
          paddingInline: '72px',
        })}
      >
        <BrandLockup
          variant="stacked-md"
          mode="original"
          className={css({ alignSelf: 'flex-start', color: 'fieldInk' })}
        />
        <div>
          <div
            className={css({
              fontFamily: 'body',
              fontWeight: 'bold',
              fontSize: '20px',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'fieldInkMuted',
              marginBottom: '20px',
            })}
          >
            Hero World Challenge · Albany
          </div>
          <div
            className={css({
              fontFamily: 'display',
              fontWeight: 'bold',
              fontSize: '76px',
              lineHeight: '1.04',
              letterSpacing: '0.005em',
              textTransform: 'uppercase',
              color: 'fieldInk',
            })}
          >
            <span className={css({ display: 'block' })}>One shot covers</span>
            <span className={css({ display: 'block' })}>the top three</span>
          </div>
        </div>
      </div>
    </div>
  )
}
