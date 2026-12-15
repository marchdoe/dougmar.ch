import { css, cx } from '../../../styled-system/css'
import { identity } from '../../content/about'
import { Basket } from './Basket'

const key = css({
  position: 'relative',
  zIndex: { xl: '1' },
  width: 'calc(16 * var(--ft))',
  height: 'calc(19 * var(--ft))',
  minHeight: '304px',
  marginInline: 'auto',
  bg: 'field',
  color: 'fieldInk',
  textAlign: 'center',
  borderLeft: 'var(--line) solid',
  borderLeftColor: 'border',
  borderRight: 'var(--line) solid',
  borderRightColor: 'border',
  borderBottom: 'var(--line) solid',
  borderBottomColor: 'border',
})

const semi = css({
  position: 'absolute',
  left: '50%',
  top: 'calc(5.25 * var(--ft))',
  width: 'calc(8 * var(--ft))',
  height: 'calc(4 * var(--ft))',
  marginLeft: 'calc(-4 * var(--ft))',
  borderLeft: '2px solid',
  borderLeftColor: 'fieldBorder',
  borderRight: '2px solid',
  borderRightColor: 'fieldBorder',
  borderBottom: '2px solid',
  borderBottomColor: 'fieldBorder',
  borderBottomLeftRadius: 'calc(4 * var(--ft))',
  borderBottomRightRadius: 'calc(4 * var(--ft))',
})

const tick = css({
  position: 'absolute',
  width: 'calc(0.7 * var(--ft))',
  height: 'var(--line)',
  bg: 'border',
})

const tickSides = [
  { id: 'left', side: css({ right: '100%' }) },
  { id: 'right', side: css({ left: '100%' }) },
]

const tickTops = [
  { id: 'block', top: css({ top: 'calc(7 * var(--ft))' }) },
  { id: 'second', top: css({ top: 'calc(8 * var(--ft))' }) },
  { id: 'third', top: css({ top: 'calc(11 * var(--ft))' }) },
  { id: 'fourth', top: css({ top: 'calc(14 * var(--ft))' }) },
]

const who = css({
  position: 'absolute',
  left: '0',
  right: '0',
  bottom: { base: '14px', md: '24px', xl: '22px' },
})

// At xl the name is held one notch under the score figures, which are the
// largest type on the court. The entrance is declared here and on the role line
// only: the score and the shot lists carry no animation of their own.
const name = css({
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: { base: '5xl', xl: 'min(7.9vw, 114px)' },
  lineHeight: '0.84',
  letterSpacing: '-0.015em',
  textTransform: 'uppercase',
  animation: 'settle 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
  animationDelay: '0ms',
})

const role = css({
  fontWeight: '600',
  fontSize: { base: '15px', md: '18px', xl: '20px' },
  lineHeight: '1.3',
  marginTop: { base: '10px', md: '12px', xl: '14px' },
  animation: 'settle 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
  animationDelay: '80ms',
})

const word = css({ display: 'block' })

export function HomeKey() {
  return (
    <header className={key}>
      {tickSides.map(({ id: sideId, side }) =>
        tickTops.map(({ id, top }) => (
          <i key={`${sideId}-${id}`} aria-hidden="true" className={cx(tick, side, top)} />
        ))
      )}
      <Basket />
      <i aria-hidden="true" className={semi} />
      <div className={who}>
        <h1 className={name}>
          <span className={word}>Doug </span>
          <span className={word}>March</span>
        </h1>
        <p className={role}>{identity.role}</p>
      </div>
    </header>
  )
}
