import { css } from '../../../styled-system/css'

const win = css({
  position: 'absolute',
  left: { base: 'calc(308 * var(--u))', sm: 'calc(674 * var(--u))', xl: 'calc(1064 * var(--u))' },
  top: { base: 'calc(354 * var(--u))', sm: 'calc(396 * var(--u))', xl: 'calc(430 * var(--u))' },
  fontSize: { base: 'calc(27 * var(--u))', sm: 'calc(60 * var(--u))', xl: 'calc(88 * var(--u))' },
  transform: 'translate(-50%, -50%)',
  fontFamily: 'display',
  fontWeight: 'bold',
  lineHeight: '1',
  whiteSpace: 'nowrap',
  color: 'fieldInk',
})

const winLabel = css({
  position: 'absolute',
  left: { base: 'calc(254 * var(--u))', sm: 'calc(570 * var(--u))', xl: 'calc(1236 * var(--u))' },
  top: { base: 'calc(405 * var(--u))', sm: 'calc(514 * var(--u))', xl: 'calc(382 * var(--u))' },
  width: { base: 'calc(104 * var(--u))', sm: 'calc(208 * var(--u))', xl: 'auto' },
  textAlign: { base: 'center', xl: 'left' },
  fontSize: {
    base: 'calc(14 * var(--u))',
    sm: 'max(14px, calc(20 * var(--u)))',
    xl: 'calc(26 * var(--u))',
  },
  fontWeight: 'bold',
  lineHeight: '1.22',
  whiteSpace: 'nowrap',
})

const winNote = css({
  display: 'block',
  fontWeight: 'normal',
  color: 'textMuted',
  fontSize: { xl: 'max(14px, calc(20 * var(--u)))' },
  marginTop: { xl: '0.2em' },
})

const loss = css({
  position: 'absolute',
  left: { base: 'calc(88 * var(--u))', sm: 'calc(80 * var(--u))', xl: 'calc(118 * var(--u))' },
  top: { base: 'calc(350 * var(--u))', sm: 'calc(500 * var(--u))', xl: 'calc(520 * var(--u))' },
  fontSize: { base: 'calc(21 * var(--u))', sm: 'calc(46 * var(--u))', xl: 'calc(62 * var(--u))' },
  transform: 'translate(-50%, -50%)',
  fontFamily: 'display',
  fontWeight: 'bold',
  lineHeight: '1',
  whiteSpace: 'nowrap',
})

const lossLabel = css({
  position: 'absolute',
  left: { base: 'calc(119 * var(--u))', sm: 'calc(32 * var(--u))', xl: 'calc(48 * var(--u))' },
  top: { base: 'calc(334 * var(--u))', sm: 'calc(562 * var(--u))', xl: 'calc(604 * var(--u))' },
  fontSize: {
    base: 'calc(14 * var(--u))',
    sm: 'max(13px, calc(18 * var(--u)))',
    xl: 'max(14px, calc(20 * var(--u)))',
  },
  fontWeight: 'bold',
  lineHeight: '1.22',
  whiteSpace: 'nowrap',
})

const lossNote = css({ display: 'block', fontWeight: 'normal', color: 'textMuted' })

export function Scores() {
  return (
    <>
      <div className={win}>115–106</div>
      <div className={winLabel}>
        Pistons
        <br />
        won by 9<span className={winNote}>2 marks out</span>
      </div>
      <div className={loss}>1–3</div>
      <div className={lossLabel}>
        Red Wings
        <br />
        lost by 2<span className={lossNote}>9 marks out</span>
      </div>
    </>
  )
}
