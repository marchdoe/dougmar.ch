import { css } from '../../../styled-system/css'

const board = css({
  bg: 'surface',
  border: '2px solid',
  borderColor: 'border',
  minWidth: '0',
  paddingTop: { base: '18px', xl: '22px' },
  paddingInline: { base: '20px', xl: '28px' },
  paddingBottom: { base: '20px', xl: '22px' },
})

const hd = css({
  display: 'flex',
  justifyContent: 'space-between',
  gap: '12px',
  fontSize: '13px',
  fontWeight: 'bold',
  letterSpacing: 'wider',
  textTransform: 'uppercase',
  color: 'textFaint',
  paddingBottom: '12px',
  borderBottom: '2px solid',
  borderBottomColor: 'border',
})

const ft = css({
  display: 'flex',
  justifyContent: 'space-between',
  gap: '12px',
  fontSize: '13px',
  fontWeight: 'bold',
  letterSpacing: 'wider',
  textTransform: 'uppercase',
  color: 'textFaint',
  marginTop: '10px',
  paddingTop: '12px',
  borderTop: '1px solid',
  borderTopColor: 'border',
})

const flag = css({ color: 'accent' })
const score = css({ display: { md: 'grid' }, gridTemplateColumns: { md: '1fr 1fr' } })

const win = css({
  display: 'flex',
  alignItems: { base: 'baseline', md: 'center' },
  justifyContent: 'space-between',
  gap: { md: '12px' },
  paddingBlock: { base: '6px', md: '12px' },
  paddingRight: { md: '24px', xl: '36px' },
})

const loss = css({
  display: 'flex',
  alignItems: { base: 'baseline', md: 'center' },
  justifyContent: 'space-between',
  flexDirection: { md: 'row-reverse' },
  gap: { md: '12px' },
  paddingBlock: { base: '6px', md: '12px' },
  paddingLeft: { md: '24px', xl: '36px' },
  borderTop: { base: '1px solid', md: 'none' },
  borderTopColor: 'border',
  borderLeft: { md: '1px solid' },
  borderLeftColor: 'border',
})

// md steps the team name to 20px so "Opponent" and its figure fit the half-width cell at 820.
const team = css({
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: { base: '24px', md: '20px', xl: '32px' },
  lineHeight: '1.1',
})
const teamMuted = css({
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: { base: '24px', md: '20px', xl: '32px' },
  lineHeight: '1.1',
  color: 'textFaint',
})
const goals = css({
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: { base: '64px', md: 'clamp(64px, calc(5vw + 30px), 104px)' },
  lineHeight: '1',
  fontVariantNumeric: 'tabular-nums lining-nums',
  color: 'accent',
})
const goalsMuted = css({
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: { base: '64px', md: 'clamp(64px, calc(5vw + 30px), 104px)' },
  lineHeight: '1',
  fontVariantNumeric: 'tabular-nums lining-nums',
  color: 'textFaint',
})

export function Scoreboard() {
  return (
    <section className={board} aria-label="Last night">
      <div className={hd}>
        <span>
          <b className={flag}>Final</b> · NHL
        </span>
        <span>Tue 15 Dec</span>
      </div>
      <div className={score}>
        <div className={win}>
          <span className={team}>Red Wings</span>
          <span className={goals}>3</span>
        </div>
        <div className={loss}>
          <span className={teamMuted}>Opponent</span>
          <span className={goalsMuted}>0</span>
        </div>
      </div>
      <div className={ft}>
        <span>Shutout</span>
        <span>Win 3–0</span>
      </div>
    </section>
  )
}
