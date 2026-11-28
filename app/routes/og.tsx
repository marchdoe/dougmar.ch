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
        bg: 'surface',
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
          bg: 'surface',
          color: 'text',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          paddingBlock: '56px',
          paddingInline: '64px',
        })}
      >
        <div
          aria-hidden="true"
          className={css({
            position: 'absolute',
            top: '0',
            right: '0',
            bottom: '0',
            width: '180px',
            bg: 'field',
          })}
        />
        <div className={css({ position: 'relative', color: 'text' })}>
          <BrandLockup variant="stacked-lg" mode="original" />
        </div>
        <h1
          className={css({
            position: 'relative',
            maxWidth: '860px',
            fontFamily: 'display',
            fontStyle: 'italic',
            fontWeight: 'light',
            textTransform: 'uppercase',
            fontSize: '64px',
            lineHeight: '1.06',
            letterSpacing: '0.01em',
            color: 'text',
          })}
        >
          Closing the gap between what gets designed and what gets built.
        </h1>
      </div>
    </div>
  )
}
