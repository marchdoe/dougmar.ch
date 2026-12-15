import { css, cx } from '../../../styled-system/css'

const score = css({
  position: { base: 'relative', xl: 'static' },
  height: { base: '72px', md: '112px', xl: '0' },
})

const final = css({
  position: 'absolute',
  left: '0',
  right: '0',
  bottom: { base: '0', xl: 'auto' },
  top: { xl: 'calc(25.9 * var(--ft))' },
  textAlign: 'center',
})

const finalWord = css({
  display: 'block',
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: { base: '24px', md: '32px' },
  lineHeight: '1.1',
})

const finalDate = css({
  display: 'block',
  fontSize: { base: '14px', md: '16px' },
  lineHeight: '1.2',
  fontWeight: '500',
  color: 'textMuted',
  marginTop: '4px',
})

const side = css({
  position: 'absolute',
  bottom: { base: '0', xl: 'auto' },
  top: { xl: 'calc(24.2 * var(--ft))' },
})

const detroit = css({ left: { base: '20px', md: '48px', xl: 'calc(1.4 * var(--ft))' } })

const opponent = css({
  right: { base: '20px', md: '48px', xl: 'calc(1.4 * var(--ft))' },
  textAlign: 'right',
})

// The largest type on the court at xl: the mockup's 120px at 1440.
const points = css({
  display: 'block',
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: { base: '52px', md: '5xl', xl: 'min(8.34vw, 120px)' },
  lineHeight: '0.8',
  letterSpacing: '-0.02em',
})

const team = css({
  display: 'block',
  fontSize: { base: '14px', md: '16px' },
  lineHeight: '1.2',
  fontWeight: '600',
  marginTop: { base: '9px', md: '12px', xl: '14px' },
})

export function Score() {
  return (
    <div className={score}>
      <p className={cx(side, detroit)}>
        <b className={cx(points, css({ color: 'accentAlt' }))}>106</b>
        <span className={team}>Pistons</span>
      </p>
      <p className={final}>
        <b className={finalWord}>Final</b>
        <span className={finalDate}>Mon 14 Dec</span>
      </p>
      <p className={cx(side, opponent)}>
        <b className={points}>108</b>
        <span className={team}>Opponent</span>
      </p>
    </div>
  )
}
