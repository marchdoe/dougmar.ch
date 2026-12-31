import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'
import { AxisCut } from './AxisCut'
import { BarFigure } from './BarFigure'
import { ChartBars } from './ChartBars'
import { ChartGap } from './ChartGap'
import { ChartScale } from './ChartScale'
import { ProjectHangers } from './ProjectHangers'

// flow-root keeps the project list's own margin inside the chart. Without it
// that margin pushes the chart 16px below the mark's plate, and the plate shows
// as a raised step behind the 115.
const chart = css({
  '--u': { base: '60px', md: '66px', xl: '34px' },
  '--foot': { base: '380px', xl: '330px' },
  display: 'flow-root',
  position: 'relative',
  marginTop: 'calc(var(--t) * -1)',
  height: 'calc(var(--t) + 18 * var(--u) + var(--foot))',
})

const won = css({
  position: 'absolute',
  left: { base: '16px', md: '32px', xl: '214px' },
  top: { base: '14px', xl: '66px' },
  fontSize: { base: '13px', md: '14px', xl: '15px' },
  lineHeight: { base: '18px', xl: '20px' },
  fontWeight: 'bold',
  color: 'accent',
})

const date = css({
  position: 'absolute',
  right: { base: '16px', md: '32px', xl: 'auto' },
  left: { xl: 'var(--c0)' },
  top: { base: '60px', md: '84px', xl: '66px' },
  textAlign: { base: 'right', xl: 'left' },
  fontSize: { base: '13px', md: '14px', xl: '15px' },
  lineHeight: { base: '18px', xl: '20px' },
  fontWeight: 'bold',
  color: 'textMuted',
})

const statement = css({
  position: 'absolute',
  left: { base: 'calc(var(--w) + 18px)', md: 'calc(var(--w) + 28px)', xl: 'var(--c0)' },
  right: { base: '20px', md: '44px', xl: 'auto' },
  top: {
    base: 'calc(var(--t) + 8 * var(--u) + 88px)',
    md: 'calc(var(--t) + 8 * var(--u) + 136px)',
    xl: 'calc(var(--t) + 8 * var(--u) + 102px)',
  },
  width: { xl: 'calc(2 * var(--cw) + 28px)' },
  maxWidth: { md: '620px', xl: '560px' },
  fontSize: { base: '16px', md: '22px', xl: '20px' },
  lineHeight: { base: '25px', md: '34px', xl: '30px' },
  color: 'text',
})

export function HomeChart() {
  return (
    <section className={chart} data-bar-page="" data-own-name="">
      <ChartBars />
      <AxisCut />
      <div className={won}>
        Pistons
        <br />
        won by 18
      </div>
      <BarFigure>115</BarFigure>
      <div className={date}>
        Thu 31 Dec 2026
        <br />
        Day 365 of 365
      </div>
      <ChartScale />
      <ProjectHangers />
      <p className={statement}>{identity.statement}</p>
      <ChartGap />
    </section>
  )
}
