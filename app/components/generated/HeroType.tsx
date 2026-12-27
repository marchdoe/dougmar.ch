import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'
import { BrandLockup } from '../BrandLockup'
import { NavWords } from './NavWords'

// The mark's disc sits 42.1% across its box, so this shift centres it on the wire.
const mark = css({
  position: 'absolute',
  left: { base: 'calc(268 * var(--u))', sm: 'calc(566 * var(--u))', xl: 'calc(892 * var(--u))' },
  top: { base: '16px', sm: '24px', xl: '20px' },
  width: 'max-content',
  lineHeight: '0',
  transform: 'translateX(-42.1%)',
})

const date = css({
  position: 'absolute',
  left: { base: 'calc(20 * var(--u))', sm: 'calc(56 * var(--u))', xl: 'calc(48 * var(--u))' },
  top: { base: 'calc(24 * var(--u))', sm: 'calc(36 * var(--u))', xl: 'calc(34 * var(--u))' },
  fontSize: {
    base: 'max(12px, calc(13 * var(--u)))',
    sm: 'max(13px, calc(16 * var(--u)))',
    xl: 'max(14px, calc(17 * var(--u)))',
  },
  lineHeight: '1.3',
  color: 'textMuted',
})

const name = css({
  position: 'absolute',
  left: { base: 'calc(16 * var(--u))', sm: 'calc(52 * var(--u))', xl: 'calc(108 * var(--u))' },
  top: { base: 'calc(65 * var(--u))', sm: 'calc(134 * var(--u))', xl: 'calc(85 * var(--u))' },
  fontSize: {
    base: 'calc(93 * var(--u))',
    sm: 'calc(103 * var(--u))',
    xl: 'calc(160 * var(--u))',
  },
  fontFamily: 'display',
  fontWeight: 'bold',
  lineHeight: '0.86',
  textAlign: 'left',
  textTransform: 'uppercase',
  whiteSpace: 'nowrap',
  animation: 'settle 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
  animationDelay: '0ms',
})

// 16 units at base ends the line short of the Pistons wire at x 308.
const role = css({
  position: 'absolute',
  margin: '0',
  left: { base: 'calc(100 * var(--u))', sm: 'calc(152 * var(--u))', xl: 'calc(236 * var(--u))' },
  top: { base: 'calc(247 * var(--u))', sm: 'calc(252 * var(--u))', xl: 'calc(256 * var(--u))' },
  fontSize: { base: 'calc(16 * var(--u))', sm: 'calc(34 * var(--u))', xl: 'calc(46 * var(--u))' },
  fontFamily: 'display',
  fontWeight: 'bold',
  lineHeight: '1',
  whiteSpace: 'nowrap',
  animation: 'settle 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
  animationDelay: '80ms',
})

const nav = css({
  position: 'absolute',
  left: { base: 'calc(100 * var(--u))', sm: 'auto' },
  right: { sm: 'calc(28 * var(--u))', xl: 'calc(48 * var(--u))' },
  top: { base: 'calc(272 * var(--u))', sm: '26px', xl: 'calc(22 * var(--u))' },
  fontSize: { base: 'calc(33 * var(--u))', sm: 'calc(30 * var(--u))', xl: 'calc(52 * var(--u))' },
})

const statement = css({
  position: 'absolute',
  margin: '0',
  left: { base: 'calc(20 * var(--u))', sm: 'calc(152 * var(--u))', xl: 'calc(236 * var(--u))' },
  top: { base: 'calc(474 * var(--u))', sm: 'calc(306 * var(--u))', xl: 'calc(328 * var(--u))' },
  width: { base: 'calc(320 * var(--u))', sm: 'calc(390 * var(--u))', xl: 'calc(590 * var(--u))' },
  fontSize: {
    base: 'max(14px, calc(17 * var(--u)))',
    sm: 'max(15px, calc(20 * var(--u)))',
    xl: 'max(15px, calc(22 * var(--u)))',
  },
  lineHeight: '1.5',
  animation: 'settle 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
  animationDelay: '160ms',
})

const nameWord = css({ display: { base: 'block', sm: 'inline' } })

export function HeroType() {
  return (
    <>
      <div className={mark}>
        <BrandLockup variant="mark-only-md" mode="original" />
      </div>
      <div className={date}>Sunday 27 December 2026</div>
      <h1 className={name}>
        <span className={nameWord}>Doug</span> <span className={nameWord}>March</span>
      </h1>
      <p className={role}>{identity.role}</p>
      <NavWords className={nav} />
      <p className={statement}>{identity.statement}</p>
    </>
  )
}
