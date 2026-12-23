import { css } from '../../../styled-system/css'

const rows = [
  { k: 'Patchy rain', v: 'Aldie' },
  { k: 'Humidity', v: '93%' },
  { k: 'Wind ESE', v: '3.1 mph' },
  { k: 'Sun', v: '7:32\u20134:47' },
  { k: 'Moon', v: 'Full' },
]

export function WeatherEar() {
  return (
    <div
      className={css({
        border: { base: '0', xl: '1px solid' },
        borderColor: 'borderStrong',
        bg: { base: 'transparent', xl: 'surface' },
        display: 'flex',
        flexDirection: { base: 'row', xl: 'column' },
        flexWrap: { base: 'wrap', xl: 'nowrap' },
        alignItems: { base: 'baseline', xl: 'stretch' },
        justifyContent: { base: 'center', xl: 'space-between' },
        textAlign: { base: 'center', xl: 'left' },
        rowGap: { base: '2px', xl: '0' },
        columnGap: { base: '10px', xl: '0' },
        paddingBlock: { xl: '16px' },
        paddingInline: { xl: '18px' },
      })}
    >
      <span
        className={css({
          fontFamily: 'display',
          fontWeight: 'bold',
          fontSize: { base: 'xl', xl: '2xl' },
          lineHeight: '1',
          letterSpacing: { xl: 'tight' },
          fontVariantNumeric: 'lining-nums',
        })}
      >
        43.8°F{' '}
        <span className={css({ fontFamily: 'display', textStyle: 'md', color: 'textMuted' })}>
          6.5°C
        </span>
      </span>
      <span
        className={css({
          display: { base: 'inline', xl: 'none' },
          textStyle: 'sm',
          color: 'textMuted',
          lineHeight: '1.35',
        })}
      >
        Patchy rain, humidity 93%. Sunset 4:47.
      </span>
      <div className={css({ display: { base: 'none', xl: 'block' } })}>
        {rows.map((r) => (
          <div
            key={r.k}
            className={css({
              display: 'flex',
              justifyContent: 'space-between',
              gap: '8px',
              textStyle: 'sm',
              color: 'textMuted',
              borderTop: '1px solid',
              borderTopColor: 'border',
              paddingBlock: '4px',
            })}
          >
            <span>{r.k}</span>
            <b className={css({ color: 'text', fontWeight: 'bold' })}>{r.v}</b>
          </div>
        ))}
      </div>
    </div>
  )
}
