import { css } from '../../../styled-system/css'

const dimension = css({
  display: { base: 'none', xl: 'block' },
  position: 'absolute',
  right: '48px',
  top: 'var(--t)',
  width: '14px',
  height: 'calc(18 * var(--u))',
  overflow: 'visible',
  color: 'accent',
})

const margin = css({
  position: 'absolute',
  right: { base: '16px', md: '32px', xl: '72px' },
  top: { base: 'calc(var(--t) + 3.8 * var(--u))', xl: 'calc(var(--t) + 6.9 * var(--u))' },
  display: { base: 'flex', xl: 'block' },
  alignItems: 'flex-end',
  gap: '10px',
  color: 'accent',
})

const figure = css({
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: { base: '72px', md: '112px', xl: '128px' },
  lineHeight: { base: '56px', md: '86px', xl: '98px' },
  letterSpacing: '-0.02em',
  textAlign: { xl: 'right' },
})

const caption = css({
  display: 'block',
  marginTop: { xl: '14px' },
  fontSize: { base: '13px', md: '15px' },
  lineHeight: { base: '17px', md: '20px' },
  fontWeight: 'bold',
  textAlign: { base: 'left', xl: 'right' },
})

// The eighteen: the dimension line down the gap and the figure it measures.
export function ChartGap() {
  return (
    <>
      <svg
        viewBox="0 0 14 612"
        preserveAspectRatio="none"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className={dimension}
      >
        <path d="M13 0V610M7 600L13 610L19 600" />
      </svg>
      <div className={margin}>
        <div className={figure}>18</div>
        <span className={caption}>
          points ahead
          <br />
          years of projects
        </span>
      </div>
    </>
  )
}
