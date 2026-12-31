import { css } from '../../../styled-system/css'

const cell = css({
  gridColumn: '1',
  gridRow: { base: '1 / span 2', md: '1' },
  minWidth: '0px',
  paddingTop: { base: '78px', md: '112px', xl: '140px' },
  paddingBottom: '40px',
})

// The vertical line box is 1.2 so the whole face fits inside it, centred in
// the bar at both widths.
const heading = css({
  marginLeft: { base: '18px', md: '50px', xl: '46px' },
  marginRight: { base: '0px', xl: '20px' },
  writingMode: { base: 'vertical-rl', xl: 'horizontal-tb' },
  whiteSpace: { base: 'nowrap', xl: 'normal' },
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: { base: '64px', md: '96px', xl: '5.2vw' },
  lineHeight: { base: '1.2', xl: '1.04' },
  letterSpacing: { base: '-0.02em', xl: '-0.035em' },
  color: 'accentText',
})

export function BarTitle({ title }: { title: string }) {
  return (
    <div className={cell}>
      <h1 className={heading}>{title}</h1>
    </div>
  )
}
