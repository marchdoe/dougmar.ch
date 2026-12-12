import { css } from '../../../styled-system/css'
import { cell, label, stacked, value } from './styles'

const locPlace = css({
  gridColumn: { md: '1 / 4', xl: '9 / 13' },
  gridRow: { xl: '4 / 5' },
})

const sunPlace = css({
  gridColumn: { md: '4 / 7', xl: '9 / 13' },
  gridRow: { xl: '5 / 6' },
})

const sigVal = css({ fontSize: { base: 'md', md: 'lg' } })
const part = css({ display: { base: 'block', md: 'inline' } })
const dot = css({ display: { base: 'none', md: 'inline' } })
const deg = css({ fontFamily: 'body', fontWeight: 'medium' })

export function HomeSignals() {
  return (
    <>
      <div className={`${cell} ${stacked} ${locPlace}`}>
        <span className={label}>Site</span>
        <div className={`${value} ${sigVal}`}>
          <span className={part}>Aldie, VA</span>
          <span className={dot}> · </span>
          <span className={part}>
            Sunny 48<span className={deg}>°</span>F
          </span>
        </div>
      </div>
      <div className={`${cell} ${stacked} ${sunPlace}`}>
        <span className={label}>Daylight</span>
        <div className={`${value} ${sigVal}`}>07:26–16:43</div>
      </div>
    </>
  )
}
