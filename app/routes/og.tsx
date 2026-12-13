import { createFileRoute } from '@tanstack/react-router'
import { css } from '../../styled-system/css'
import { BrandLockup } from '../components/BrandLockup'
import { identity } from '../content/about'

export const Route = createFileRoute('/og')({ component: OgCard })

function OgCard() {
  const words = identity.name.split(' ')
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
          boxSizing: 'border-box',
          width: '1200px',
          height: '630px',
          flex: 'none',
          bg: 'bg',
          color: 'text',
          paddingBlock: '64px',
          paddingInline: '72px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        })}
      >
        <div
          className={css({
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: '32px',
          })}
        >
          <div
            className={css({
              boxSizing: 'border-box',
              display: 'inline-flex',
              bg: 'surface',
              borderStyle: 'solid',
              borderWidth: '2px',
              borderColor: 'borderStrong',
              paddingBlock: '10px',
              paddingInline: '14px',
            })}
          >
            <BrandLockup variant="mark-only-md" mode="original" />
          </div>
          <div
            className={css({
              fontFamily: 'body',
              fontSize: '20px',
              fontWeight: 'bold',
              letterSpacing: '0.09em',
              textTransform: 'uppercase',
              color: 'textMuted',
              textAlign: 'right',
            })}
          >
            {identity.role}
          </div>
        </div>
        <h1
          className={css({
            fontFamily: 'display',
            fontWeight: 'bold',
            fontVariationSettings: "'wdth' 118",
            fontSize: '168px',
            lineHeight: '0.88',
            letterSpacing: '-0.02em',
            color: 'text',
          })}
        >
          {words.map((w) => (
            <span key={w} className={css({ display: 'block' })}>
              {w}
            </span>
          ))}
        </h1>
      </div>
    </div>
  )
}
