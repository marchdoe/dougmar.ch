import { css, cx } from '../../../styled-system/css'
import { BrandLockup } from '../BrandLockup'
import { capClass, DOT } from './cap'
import { Spindle } from './Spindle'

export function OgCard() {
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
          '--mid': '30px',
          '--hole': '24px',
          '--midgap': '14px',
          position: 'relative',
          width: '1200px',
          height: '630px',
          flexShrink: '0',
          bg: 'bg',
          color: 'text',
          overflow: 'hidden',
          _before: {
            content: '""',
            position: 'absolute',
            left: '560px',
            top: '-65px',
            width: '760px',
            height: '760px',
            borderRadius: 'full',
            bg: 'field',
          },
          _after: {
            content: '""',
            position: 'absolute',
            left: '680px',
            top: '55px',
            width: '520px',
            height: '520px',
            borderRadius: 'full',
            border: '2px solid',
            borderColor: 'fieldBorder',
          },
        })}
      >
        <h1
          className={css({
            position: 'absolute',
            zIndex: '1',
            left: '72px',
            top: '72px',
            width: '600px',
            fontFamily: 'display',
            fontWeight: 'bold',
            fontSize: '144px',
            lineHeight: '0.9',
            letterSpacing: '-0.035em',
            fontVariationSettings: '"opsz" 96',
          })}
        >
          <span className={css({ display: 'block' })}>Doug</span>{' '}
          <span className={css({ display: 'block' })}>March</span>
        </h1>
        {/* Score line sits directly under the headline, well inside the card's safe margin. */}
        <div
          className={cx(
            capClass,
            css({
              position: 'absolute',
              zIndex: '1',
              left: '72px',
              top: '380px',
              width: '560px',
              color: 'textMuted',
            })
          )}
        >
          {`Pistons 118–109${DOT}Red Wings 2–5`}
        </div>
        <div
          className={css({
            position: 'absolute',
            zIndex: '1',
            left: '680px',
            top: '75px',
            width: '480px',
            height: '480px',
            borderRadius: 'full',
            bg: 'accent',
            color: 'accentText',
            display: 'grid',
            gridTemplateRows: '1fr var(--mid) 1fr',
            gridTemplateColumns: '100%',
            textAlign: 'center',
          })}
        >
          <div
            className={css({
              gridRow: '1',
              gridColumn: '1',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              alignItems: 'center',
              paddingBottom: '28px',
            })}
          >
            <BrandLockup variant="mark-only-md" mode="original" roleLine />
          </div>
          <Spindle tone="a" left="Side A" right="45 rpm" />
          <div
            className={css({
              gridRow: '3',
              gridColumn: '1',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              paddingTop: '28px',
            })}
          >
            <div className={cx(capClass, css({ color: 'accentAlt' }))}>Sat 19 Dec 2026</div>
          </div>
        </div>
      </div>
    </div>
  )
}
