import { css, cx } from '../../../styled-system/css'
import { RingMarks, ringClass } from './Ring'

const name = css({
  '--ring': {
    base: '246px',
    sm: 'min(56vw, 520px)',
    xl: 'clamp(427px, 35.6vw, 512px)',
  },
  '--ey': { base: '56px', sm: '82px', xl: '104px' },
  textStyle: 'hero',
  fontFamily: 'display',
  fontWeight: 'normal',
  lineHeight: '1',
  // The browser's default h1 margin pushed the circles down the sheet.
  marginTop: '0px',
  marginBottom: '0px',
  display: 'flex',
  flexDirection: { base: 'column', xl: 'row' },
  justifyContent: { base: 'flex-start', xl: 'space-between' },
  paddingTop: { base: '82px', sm: '120px', xl: '44px' },
  paddingInline: { base: '14px', sm: '40px', xl: 'clamp(52px, 4.7vw, 68px)' },
})

const second = css({
  alignSelf: { base: 'flex-end', xl: 'auto' },
  marginTop: { base: '-24px', sm: '-9vw', xl: '0px' },
})

const score = css({
  position: 'absolute',
  top: { base: '158px', sm: '194px', xl: '310px' },
  right: { base: '10px', sm: '56px', xl: 'auto' },
  left: { base: 'auto', xl: '50%' },
  transform: { base: 'none', xl: 'translateX(-50%)' },
  width: { base: '74px', sm: '190px', xl: '180px' },
  textAlign: { base: 'right', xl: 'center' },
})

export function NameCircles() {
  return (
    <>
      <h1 className={name}>
        <span className={ringClass}>
          <RingMarks>
            <span className={css({ display: 'block' })}>Doug</span>
          </RingMarks>
        </span>{' '}
        <span className={cx(ringClass, second)}>
          <RingMarks>
            <span className={css({ display: 'block' })}>March</span>
          </RingMarks>
        </span>
      </h1>
      <div className={score}>
        <div
          className={css({
            fontFamily: 'display',
            fontSize: { base: '48px', sm: '88px', xl: 'clamp(96px, 8.4vw, 120px)' },
            lineHeight: '1.1',
            color: 'accent',
            whiteSpace: 'nowrap',
          })}
        >
          4–5
        </div>
        <div
          className={css({
            fontSize: { base: '14px', xl: '16px' },
            fontWeight: '600',
            lineHeight: '1.35',
            color: 'textMuted',
          })}
        >
          <strong
            className={css({
              display: 'block',
              color: 'text',
              fontWeight: 'bold',
              whiteSpace: 'nowrap',
            })}
          >
            Red Wings
          </strong>
          29 Dec, lost by 1
        </div>
      </div>
    </>
  )
}
