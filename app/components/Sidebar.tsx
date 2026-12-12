import { css } from '../../styled-system/css'

const columns = ['1', '2', '3', '4', '5', '6', '7', '8']
const rows = ['A', 'B', 'C', 'D', 'E', 'F']

const zonesTop = css({
  position: 'absolute',
  left: { base: '12px', md: '38px', xl: '44px' },
  right: { base: '12px', md: '38px', xl: '44px' },
  top: { base: '6px', md: '4px' },
  height: { base: '24px', md: '34px', xl: '40px' },
  display: 'flex',
  justifyContent: 'space-around',
  alignItems: 'center',
  fontFamily: 'display',
  fontWeight: 'semibold',
  fontSize: { base: '2xs', md: 'xs' },
  letterSpacing: 'wide',
  color: 'textMuted',
})

const zonesBottom = css({
  position: 'absolute',
  left: { base: '12px', md: '38px', xl: '44px' },
  right: { base: '12px', md: '38px', xl: '44px' },
  bottom: '4px',
  height: { base: '24px', md: '34px', xl: '40px' },
  display: { base: 'none', md: 'flex' },
  justifyContent: 'space-around',
  alignItems: 'center',
  fontFamily: 'display',
  fontWeight: 'semibold',
  fontSize: 'xs',
  letterSpacing: 'wide',
  color: 'textMuted',
})

const zonesLeft = css({
  position: 'absolute',
  left: '0px',
  top: { md: '40px', xl: '44px' },
  bottom: { md: '40px', xl: '44px' },
  width: { md: '38px', xl: '44px' },
  display: { base: 'none', md: 'flex' },
  flexDirection: 'column',
  justifyContent: 'space-around',
  alignItems: 'center',
  fontFamily: 'display',
  fontWeight: 'semibold',
  fontSize: 'xs',
  color: 'textMuted',
})

const zonesRight = css({
  position: 'absolute',
  right: '0px',
  top: { md: '40px', xl: '44px' },
  bottom: { md: '40px', xl: '44px' },
  width: { md: '38px', xl: '44px' },
  display: { base: 'none', md: 'flex' },
  flexDirection: 'column',
  justifyContent: 'space-around',
  alignItems: 'center',
  fontFamily: 'display',
  fontWeight: 'semibold',
  fontSize: 'xs',
  color: 'textMuted',
})

export function Sidebar() {
  return (
    <>
      <div aria-hidden="true" className={zonesTop}>
        {columns.map((c) => (
          <span key={c}>{c}</span>
        ))}
      </div>
      <div aria-hidden="true" className={zonesLeft}>
        {rows.map((r) => (
          <span key={r}>{r}</span>
        ))}
      </div>
      <div aria-hidden="true" className={zonesRight}>
        {rows.map((r) => (
          <span key={r}>{r}</span>
        ))}
      </div>
      <div aria-hidden="true" className={zonesBottom}>
        {columns.map((c) => (
          <span key={c}>{c}</span>
        ))}
      </div>
    </>
  )
}
