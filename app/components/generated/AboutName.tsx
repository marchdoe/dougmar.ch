import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'

// The cell paints its own cobalt so the masthead keeps the wide bar on the
// phone, where the bar below it thins to an edge stripe.
const cell = css({
  gridColumn: '1',
  gridRow: { base: '1', md: '1 / span 2' },
  minWidth: '0px',
  bg: 'accent',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  paddingTop: { base: '78px', md: '112px', xl: '128px' },
  paddingBottom: { base: '32px', md: '48px' },
})

const name = css({
  marginTop: '0px',
  marginRight: '0px',
  marginBottom: '0px',
  marginLeft: { base: '13px', md: '41px', xl: '41px' },
  writingMode: { base: 'vertical-rl', xl: 'horizontal-tb' },
  whiteSpace: 'nowrap',
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: { base: '72px', md: '112px', xl: 'clamp(136px, calc(14vw - 41.6px), 160px)' },
  lineHeight: { base: '1.2', xl: '1.04' },
  letterSpacing: { base: '-0.02em', xl: '-0.035em' },
  color: 'accentText',
})

const role = css({
  order: { xl: '-1' },
  marginLeft: { base: '44px', md: '92px', xl: '48px' },
  marginTop: { base: '24px', md: '32px', xl: '0px' },
  marginBottom: { xl: '32px' },
  writingMode: { base: 'vertical-rl', xl: 'horizontal-tb' },
  whiteSpace: 'nowrap',
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: { base: '20px', md: '26px', xl: '28px' },
  lineHeight: '1.2',
  color: 'accentText',
})

const nameLine = css({ display: { xl: 'block' } })

export function AboutName() {
  return (
    <div className={cell} data-own-name="">
      <h1 className={name}>
        <span className={nameLine}>Doug</span> <span className={nameLine}>March</span>
      </h1>
      <div className={role}>{identity.role}</div>
    </div>
  )
}
