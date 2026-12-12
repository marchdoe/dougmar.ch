import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'
import { cell, label, stacked, value } from './styles'

const rolePlace = css({
  gridColumn: { base: '1 / -1', md: '1 / 5', xl: '9 / 13' },
  gridRow: { xl: '2 / 3' },
})

const drawnPlace = css({
  gridColumn: { md: '5 / 6', xl: '9 / 11' },
  gridRow: { xl: '3 / 4' },
})

const scalePlace = css({
  gridColumn: { md: '6 / 7', xl: '11 / 13' },
  gridRow: { xl: '3 / 4' },
})

const roleVal = css({
  fontStyle: 'italic',
  fontSize: 'xl',
  lineHeight: '1.05',
  letterSpacing: 'tight',
})
const drawnVal = css({ fontSize: 'md', whiteSpace: 'nowrap' })
const scaleVal = css({ fontSize: 'lg' })

export function HomeSpecs() {
  return (
    <>
      <div className={`${cell} ${rolePlace}`}>
        <span className={label}>Discipline</span>
        <div className={`${value} ${roleVal}`}>{identity.role}</div>
      </div>
      <div className={`${cell} ${stacked} ${drawnPlace}`}>
        <span className={label}>Drawn and checked</span>
        <div className={`${value} ${drawnVal}`}>DM / DM</div>
      </div>
      <div className={`${cell} ${stacked} ${scalePlace}`}>
        <span className={label}>Scale</span>
        <div className={`${value} ${scaleVal}`}>1:1</div>
      </div>
    </>
  )
}
