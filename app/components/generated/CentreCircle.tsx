import { css } from '../../../styled-system/css'

const circle = css({
  position: { xl: 'absolute' },
  left: { xl: '50%' },
  bottom: { xl: '0' },
  marginTop: { base: '36px', xl: '0' },
  marginLeft: { base: 'auto', xl: 'calc(-6 * var(--ft))' },
  marginRight: { base: 'auto', xl: '0' },
  width: { base: 'calc(14 * var(--ft))', md: 'calc(12 * var(--ft))' },
  height: { base: 'calc(7 * var(--ft))', md: 'calc(6 * var(--ft))' },
  borderTopLeftRadius: 'calc(7 * var(--ft))',
  borderTopRightRadius: 'calc(7 * var(--ft))',
  bg: 'field',
  color: 'fieldInk',
  borderTop: 'var(--line) solid',
  borderTopColor: 'border',
  borderLeft: 'var(--line) solid',
  borderLeftColor: 'border',
  borderRight: 'var(--line) solid',
  borderRightColor: 'border',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'flex-end',
  paddingBottom: { base: '12px', xl: '26px' },
})

const temperature = css({
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: { base: '32px', xl: '44px' },
  lineHeight: '1',
  marginBottom: { base: '5px', xl: '8px' },
})

const detail = css({
  fontSize: { base: '14px', xl: '16px' },
  lineHeight: '1.35',
  fontWeight: '500',
  color: 'fieldInkMuted',
})

export function CentreCircle() {
  return (
    <p className={circle}>
      <b className={temperature}>57.5°F</b>
      <span className={detail}>Light rain shower</span>
      <span className={detail}>Aldie, Virginia</span>
    </p>
  )
}
