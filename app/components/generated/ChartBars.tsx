import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'
import { BarLabel } from './BarLabel'

const win = css({
  position: 'absolute',
  left: '0px',
  bottom: '0px',
  top: 'var(--t)',
  width: 'var(--w)',
  bg: 'accent',
  color: 'accentText',
})

const opp = css({
  position: 'absolute',
  left: 'var(--w)',
  right: '0px',
  bottom: '0px',
  top: 'calc(var(--t) + 18 * var(--u))',
  bg: 'field',
  color: 'fieldInk',
})

// The margin is zeroed here because the browser's own h1 margin (0.67em) moves
// a positioned heading: up off the 97 line when wide, out of the bar when
// vertical. The vertical line box is 1.2 so the whole face fits inside it.
const heroName = css({
  position: 'absolute',
  margin: '0px',
  left: { base: '13px', md: '31px', xl: '41px' },
  top: { base: '78px', md: '112px', xl: 'auto' },
  bottom: { xl: 'calc(var(--foot) - 0.165em)' },
  writingMode: { base: 'vertical-rl', xl: 'horizontal-tb' },
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: { base: '72px', md: '128px', xl: 'clamp(136px, calc(14vw - 41.6px), 160px)' },
  lineHeight: { base: '1.2', xl: '1.04' },
  letterSpacing: { base: '-0.02em', xl: '-0.035em' },
  textAlign: 'left',
  whiteSpace: 'nowrap',
  color: 'accentText',
  animation: 'rise 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
  animationDelay: '0ms',
})

const role = css({
  position: 'absolute',
  left: { base: '44px', md: '92px', xl: '48px' },
  top: { base: '496px', md: '850px', xl: '248px' },
  writingMode: { base: 'vertical-rl', xl: 'horizontal-tb' },
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: { base: '20px', md: '26px', xl: '28px' },
  lineHeight: '1.2',
  whiteSpace: 'nowrap',
  color: 'accentText',
  animation: 'rise 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
  animationDelay: '80ms',
})

const opponentScore = css({
  position: 'absolute',
  left: { base: '18px', md: '28px', xl: 'auto' },
  right: { xl: '46px' },
  top: { base: '138px', md: '120px', xl: '14px' },
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: { base: '72px', md: '112px' },
  lineHeight: '1',
  letterSpacing: '-0.02em',
})

const nameLine = css({ display: { xl: 'block' } })

export function ChartBars() {
  return (
    <>
      <div className={win}>
        <h1 className={heroName}>
          <span className={nameLine}>Doug</span> <span className={nameLine}>March</span>
        </h1>
        <div className={role}>{identity.role}</div>
        <BarLabel name="Pistons" note="Won" />
      </div>
      <div className={opp}>
        <div className={opponentScore}>97</div>
        <BarLabel name="Opponent" note="Final, Wed 30 Dec" ink />
      </div>
    </>
  )
}
