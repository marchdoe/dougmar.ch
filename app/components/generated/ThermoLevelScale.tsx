import { css } from '../../../styled-system/css'

const F_TICKS = Array.from({ length: 33 }, (_, i) => `hf${i}`)
const C_TICKS = Array.from({ length: 18 }, (_, i) => `hc${i}`)
const F_NUMS = ['\u221240', '\u221220', '0', '20', '40', '60', '80', '100', '120']
const C_NUMS = ['\u221240', '\u221230', '\u221220', '\u221210', '0', '10', '20', '30', '40']

const row = {
  position: 'absolute',
  left: '0',
  display: 'flex',
  justifyContent: 'space-between',
} as const
const tick = css({
  display: 'block',
  width: '1px',
  height: '12px',
  bg: 'textFaint',
  _odd: { height: '24px', bg: 'textMuted' },
})
const num = css({
  display: 'flex',
  justifyContent: 'center',
  width: '0',
  whiteSpace: 'nowrap',
  fontVariantNumeric: 'tabular-nums',
})
const unit = css({
  position: 'absolute',
  left: '-150px',
  width: '120px',
  textAlign: 'center',
  fontFamily: 'display',
  lineHeight: '1',
})

export function ThermoLevelScale() {
  return (
    <div
      className={css({ position: 'absolute', left: '150px', right: '24px', top: '0', bottom: '0' })}
    >
      <div
        className={css({
          position: 'absolute',
          left: '42%',
          bottom: 'calc(100% - 76px)',
          paddingLeft: '24px',
          paddingBottom: '100px',
        })}
      >
        <span
          aria-hidden="true"
          className={css({
            position: 'absolute',
            left: '0',
            top: '18px',
            bottom: '0',
            width: '2px',
            bg: 'accent',
          })}
        />
        <p className={css({ display: 'flex', alignItems: 'flex-end', gap: '28px' })}>
          <span
            className={css({
              display: 'block',
              fontFamily: 'display',
              fontWeight: 'light',
              fontSize: 'clamp(72px, 30px + 5.6vw, 112px)',
              lineHeight: '1',
              letterSpacing: '-0.02em',
              color: 'text',
              whiteSpace: 'nowrap',
            })}
          >
            27.2
            <sup
              className={css({
                fontSize: '0.42em',
                verticalAlign: 'top',
                position: 'relative',
                top: '0.25em',
                marginLeft: '2px',
                letterSpacing: '0',
              })}
            >
              °F
            </sup>
          </span>
          <span>
            <span
              className={css({
                display: 'block',
                fontFamily: 'display',
                fontSize: '32px',
                lineHeight: '1.2',
                color: 'accentAlt',
                marginBottom: '6px',
              })}
            >
              {'\u22122.7°C'}
            </span>
            <span
              className={css({
                display: 'block',
                fontSize: '13px',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'textMuted',
                marginTop: '6px',
                fontWeight: '600',
              })}
            >
              Aldie, this morning
            </span>
          </span>
        </p>
      </div>
      <div
        aria-hidden="true"
        className={css({
          ...row,
          right: '0',
          top: '0',
          fontFamily: 'display',
          fontWeight: 'normal',
          fontSize: '30px',
          lineHeight: '1',
          color: 'text',
        })}
      >
        {F_NUMS.map((n) => (
          <span key={n} className={num}>
            {n}
          </span>
        ))}
      </div>
      <div
        aria-hidden="true"
        className={css({ ...row, right: '0', top: '46px', height: '24px', alignItems: 'flex-end' })}
      >
        {F_TICKS.map((t) => (
          <i key={t} className={tick} />
        ))}
      </div>
      <div
        aria-hidden="true"
        className={css({
          ...row,
          right: '4.375%',
          top: '130px',
          height: '24px',
          alignItems: 'flex-start',
        })}
      >
        {C_TICKS.map((t) => (
          <i key={t} className={tick} />
        ))}
      </div>
      <div
        aria-hidden="true"
        className={css({
          ...row,
          right: '10%',
          top: '162px',
          fontFamily: 'display',
          fontWeight: 'light',
          fontSize: '22px',
          lineHeight: '1',
          color: 'textMuted',
        })}
      >
        {C_NUMS.map((n) => (
          <span key={n} className={num}>
            {n}
          </span>
        ))}
      </div>
      <span
        aria-hidden="true"
        className={`${unit} ${css({ top: '0', fontSize: '30px', color: 'text' })}`}
      >
        °F
      </span>
      <span
        aria-hidden="true"
        className={`${unit} ${css({ top: '166px', fontSize: '22px', color: 'textMuted' })}`}
      >
        °C
      </span>
      <div
        aria-hidden="true"
        className={css({
          position: 'absolute',
          left: '45%',
          top: '36px',
          height: '118px',
          width: '1px',
          bg: 'accentAlt',
        })}
      />
      <span
        className={css({
          position: 'absolute',
          left: 'calc(45% + 26px)',
          top: '196px',
          fontSize: '13px',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          fontWeight: '600',
          color: 'accentAlt',
          whiteSpace: 'nowrap',
        })}
      >
        Freezing, 32°F
      </span>
    </div>
  )
}
