import { createFileRoute } from '@tanstack/react-router'
import { css, cx } from '../../styled-system/css'
import { BrandLockup } from '../components/BrandLockup'
import { lbl } from '../components/generated/styles'
import { identity } from '../content/about'

export const Route = createFileRoute('/og')({ component: OgCard })

function OgStub() {
  return (
    <div
      className={css({
        boxSizing: 'border-box',
        minHeight: '0',
        borderLeftWidth: '2px',
        borderLeftStyle: 'dashed',
        borderLeftColor: 'fieldBorder',
        paddingBlock: '40px',
        paddingInline: '32px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      })}
    >
      <span className={cx(lbl, css({ color: 'fieldInkMuted' }))}>Thu 17 Dec, Final, NHL</span>
      <span className={css({ display: 'flex', flexDirection: 'column', gap: '4px' })}>
        <span
          className={css({
            fontFamily: 'display',
            fontSize: '28px',
            lineHeight: '1',
            color: 'fieldInk',
          })}
        >
          Red Wings
        </span>
        <span className={cx(lbl, css({ color: 'accentAlt' }))}>Win</span>
        <span
          className={css({
            fontFamily: 'display',
            fontSize: '88px',
            lineHeight: '0.9',
            color: 'accentAlt',
            marginTop: '8px',
          })}
        >
          4–1
        </span>
      </span>
    </div>
  )
}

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
          boxSizing: 'border-box',
          width: '1200px',
          height: '630px',
          flex: 'none',
          bg: 'bg',
          padding: '48px',
        })}
      >
        <div
          className={css({
            boxSizing: 'border-box',
            height: '100%',
            bg: 'field',
            color: 'fieldInk',
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1fr) 280px',
            gridTemplateRows: 'minmax(0, 1fr)',
          })}
        >
          <div
            className={css({
              boxSizing: 'border-box',
              minHeight: '0',
              paddingTop: '36px',
              paddingBottom: '40px',
              paddingInline: '44px',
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
                gap: '16px',
              })}
            >
              <span className={cx(lbl, css({ color: 'accentAlt' }))}>Admit one</span>
              <BrandLockup variant="mark-only-md" mode="original" />
            </div>
            <h1
              className={css({
                fontFamily: 'display',
                fontWeight: 'normal',
                fontSize: '104px',
                lineHeight: '0.9',
                letterSpacing: '-0.015em',
                color: 'fieldInk',
                width: 'fit-content',
                maxWidth: '100%',
              })}
            >
              {identity.name}
            </h1>
            <span className={cx(lbl, css({ color: 'accentAlt', fontSize: '16px' }))}>
              {identity.role}
            </span>
          </div>
          <OgStub />
        </div>
      </div>
    </div>
  )
}
