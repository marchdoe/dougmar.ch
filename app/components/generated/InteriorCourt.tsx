import { css } from '../../../styled-system/css'
import { BallMark } from './BallMark'
import { Basket } from './Basket'

const baseline = css({
  position: 'relative',
  bg: 'surface',
  paddingBottom: { base: '24px', md: '32px' },
  '&[data-page=work]': {
    borderBottom: 'var(--line) solid',
    borderBottomColor: 'border',
  },
})

const key = css({
  position: 'relative',
  width: { base: 'calc(18 * var(--ft))', xl: 'calc(22 * var(--ft))' },
  height: 'calc(11 * var(--ft))',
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

// Sized in vw because the key is: the longest title, Twittertale, stays on one
// line inside the paint at every width and is 40px at 360.
const heading = css({
  position: 'absolute',
  left: '0',
  right: '0',
  bottom: { base: '14px', md: '22px' },
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: { base: '11.12vw', md: '7.2vw', xl: '5.9vw' },
  lineHeight: '0.9',
  letterSpacing: '-0.03em',
  textTransform: 'uppercase',
  whiteSpace: 'nowrap',
  animation: 'settle 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
  animationDelay: '0ms',
})

const circle = css({
  width: { base: 'calc(12 * var(--ft))', md: 'calc(9 * var(--ft))', xl: 'calc(8 * var(--ft))' },
  height: { base: 'calc(6 * var(--ft))', md: 'calc(4.5 * var(--ft))', xl: 'calc(4 * var(--ft))' },
  marginInline: 'auto',
  bg: 'field',
  borderLeft: 'var(--line) solid',
  borderLeftColor: 'border',
  borderRight: 'var(--line) solid',
  borderRightColor: 'border',
  borderBottom: 'var(--line) solid',
  borderBottomColor: 'border',
  borderBottomLeftRadius: 'calc(6 * var(--ft))',
  borderBottomRightRadius: 'calc(6 * var(--ft))',
})

export function InteriorCourt({ title, page }: { title: string; page: 'work' | 'about' }) {
  return (
    <header data-court="interior" data-page={page} className={baseline}>
      <div className={key}>
        <Basket />
        <h1 className={heading}>{title}</h1>
      </div>
      <div className={circle}>
        <BallMark />
      </div>
    </header>
  )
}
