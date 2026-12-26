import { css } from '../../../styled-system/css'

const report = css({
  position: 'absolute',
  left: { base: '20px', xl: 'auto' },
  right: { xl: '4.45%' },
  top: { base: '14.3%', xl: '18.76%' },
  display: { base: 'flex', xl: 'block' },
  alignItems: 'center',
  gap: '12px',
  textAlign: { base: 'left', xl: 'right' },
})

const temp = css({
  fontFamily: 'display',
  fontWeight: 'normal',
  fontSize: { base: '36px', sm: '56px', xl: '96px' },
  lineHeight: '1',
  letterSpacing: '-0.01em',
  color: 'accent',
})

const conditions = css({
  fontSize: { base: '14px', sm: '18px' },
  lineHeight: { base: '1.3', xl: '1.4' },
  marginTop: { base: '0', xl: '8px' },
  color: 'textMuted',
})

const line = css({ display: 'block' })
const wideLine = css({ display: { base: 'none', xl: 'block' } })

export function WeatherReport() {
  return (
    <div className={report}>
      <div className={temp}>28.6°F</div>
      <div className={conditions}>
        <span className={line}>Clear, Sat 26 Dec</span>
        <span className={line}>Feels like 23.4°F</span>
        <span className={wideLine}>Wind SW 4.7 mph</span>
      </div>
    </div>
  )
}
