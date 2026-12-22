import { css } from '../../../styled-system/css'

const nav = css({
  display: { base: 'grid', xl: 'none' },
  gridTemplateColumns: '1fr 1fr',
  marginTop: '22px',
  maxWidth: { md: '460px' },
  borderTopStyle: 'solid',
  borderTopWidth: '3px',
  borderTopColor: 'borderStrong',
})

const first = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  minHeight: '52px',
  paddingLeft: '2px',
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: '22px',
  borderBottomStyle: 'solid',
  borderBottomWidth: '1px',
  borderBottomColor: 'border',
})

const second = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  minHeight: '52px',
  paddingLeft: '14px',
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: '22px',
  borderBottomStyle: 'solid',
  borderBottomWidth: '1px',
  borderBottomColor: 'border',
  borderLeftStyle: 'solid',
  borderLeftWidth: '1px',
  borderLeftColor: 'border',
})

const arrow = css({
  fontFamily: 'body',
  fontSize: '18px',
  fontWeight: 'bold',
  color: 'textMuted',
  paddingRight: '12px',
})

export function PhoneNav() {
  return (
    <nav aria-label="Primary" className={nav}>
      <a href="/work" className={first}>
        Work <span className={arrow}>→</span>
      </a>
      <a href="/about" className={second}>
        About <span className={arrow}>→</span>
      </a>
    </nav>
  )
}
