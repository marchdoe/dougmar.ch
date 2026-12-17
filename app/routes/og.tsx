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
        zIndex: '9999',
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
          flex: 'none',
          bg: 'bg',
          color: 'text',
        })}
      >
        <div className={css({ position: 'absolute', top: '72px', right: '80px' })}>
          <BrandLockup variant="mark-only-md" mode="original" />
        </div>
        <div
          className={css({
            position: 'absolute',
            left: '72px',
            right: '72px',
            bottom: '72px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
          })}
        >
          <h1
            className={css({
              display: 'inline-block',
              bg: 'field',
              color: 'fieldInk',
              fontFamily: 'display',
              fontStyle: 'italic',
              fontWeight: 'bold',
              textTransform: 'uppercase',
              fontSize: '120px',
              lineHeight: '0.92',
              letterSpacing: '-0.015em',
              borderLeft: '10px solid',
              borderLeftColor: 'accent',
              paddingTop: '18px',
              paddingBottom: '12px',
              paddingLeft: '36px',
              paddingRight: '40px',
            })}
          >
            Doug March
          </h1>
          <div
            className={css({
              bg: 'surface',
              color: 'text',
              marginLeft: '10px',
              fontSize: '22px',
              fontWeight: 'bold',
              letterSpacing: '0.09em',
              textTransform: 'uppercase',
              paddingBlock: '12px',
              paddingInline: '36px',
              lineHeight: '1.3',
            })}
          >
            {identity.role}
          </div>
          <div
            className={css({
              alignSelf: 'stretch',
              height: '6px',
              bg: 'accent',
              marginTop: '40px',
            })}
          />
        </div>
      </div>
    </div>
  )
}
