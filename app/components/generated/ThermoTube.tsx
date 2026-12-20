import { css } from '../../../styled-system/css'

const F_TICKS = Array.from({ length: 33 }, (_, i) => `f${i}`)
const C_TICKS = Array.from({ length: 18 }, (_, i) => `c${i}`)
const F_NUMS = ['\u221240', '\u221220', '0', '20', '40', '60', '80', '100', '120']
const C_NUMS = ['\u221240', '\u221230', '\u221220', '\u221210', '0', '10', '20', '30', '40']

const tick = css({
  display: 'block',
  height: '1px',
  width: '7px',
  bg: 'textFaint',
  _odd: { width: '14px', bg: 'textMuted' },
})
const num = css({
  display: 'flex',
  alignItems: 'center',
  height: '0',
  fontWeight: '500',
  fontSize: '13px',
  fontVariantNumeric: 'tabular-nums',
  color: 'textMuted',
})
const col = {
  position: 'absolute',
  bottom: '124px',
  display: 'flex',
  flexDirection: 'column-reverse',
  justifyContent: 'space-between',
} as const
const unit = css({
  position: 'absolute',
  top: '-6px',
  fontFamily: 'display',
  fontSize: '16px',
  color: 'text',
})

export function ThermoTube() {
  return (
    <div
      aria-hidden="true"
      className={css({ position: 'relative', height: { base: '420px', sm: '600px' } })}
    >
      <span className={`${unit} ${css({ right: 'calc(50% + 24px)' })}`}>°F</span>
      <span className={`${unit} ${css({ left: 'calc(50% + 24px)' })}`}>°C</span>
      <div
        className={css({
          position: 'absolute',
          left: 'calc(50% - 17px)',
          width: '34px',
          top: '0',
          bottom: '50px',
          border: '2px solid',
          borderColor: 'borderStrong',
          borderRadius: '999px',
        })}
      />
      <div
        className={css({
          position: 'absolute',
          left: 'calc(50% - 4px)',
          width: '8px',
          top: '16px',
          bottom: '80px',
          bg: 'border',
        })}
      />
      <div
        className={css({ ...col, top: '24px', right: 'calc(50% + 19px)', alignItems: 'flex-end' })}
      >
        {F_TICKS.map((t) => (
          <i key={t} className={tick} />
        ))}
      </div>
      <div
        className={css({
          ...col,
          top: 'calc(24px + (100% - 148px) * 0.04375)',
          left: 'calc(50% + 19px)',
          alignItems: 'flex-start',
        })}
      >
        {C_TICKS.map((t) => (
          <i key={t} className={tick} />
        ))}
      </div>
      <div
        className={css({ ...col, top: '24px', right: 'calc(50% + 36px)', alignItems: 'flex-end' })}
      >
        {F_NUMS.map((n) => (
          <span key={n} className={num}>
            {n}
          </span>
        ))}
      </div>
      <div
        className={css({
          ...col,
          top: 'calc(24px + (100% - 148px) * 0.1)',
          left: 'calc(50% + 36px)',
        })}
      >
        {C_NUMS.map((n) => (
          <span key={n} className={num}>
            {n}
          </span>
        ))}
      </div>
      <div
        className={css({
          position: 'absolute',
          left: 'calc(50% - 30px)',
          width: '60px',
          height: '1px',
          bg: 'accentAlt',
          top: 'calc(24px + (100% - 148px) * 0.55)',
        })}
      />
      <div
        className={css({
          position: 'absolute',
          left: 'calc(50% - 4px)',
          width: '8px',
          bottom: '70px',
          top: 'calc(24px + (100% - 148px) * 0.58)',
          bg: 'accent',
        })}
      />
      <div
        className={css({
          position: 'absolute',
          left: 'calc(50% - 42px)',
          bottom: '0',
          width: '84px',
          height: '84px',
          borderRadius: '50%',
          border: '2px solid',
          borderColor: 'borderStrong',
          bg: 'bg',
          _after: {
            content: '""',
            position: 'absolute',
            inset: '10px',
            borderRadius: '50%',
            bg: 'accent',
          },
        })}
      />
    </div>
  )
}
