import { css } from '../../../styled-system/css'

const BOARD = [
  { pos: '01', name: 'Scheffler', score: '−19' },
  { pos: '02', name: 'Young', score: '−16' },
  { pos: '03', name: 'Si Woo', score: '−15' },
  { pos: 'T4', name: 'Xander', score: '−13' },
  { pos: 'T4', name: 'Burns', score: '−13' },
]

// Orbit placement at lg; at base the board is a straight ranked list.
const SAT_POS = [
  css({ lg: { left: '6vw', bottom: '6%' } }),
  css({ lg: { left: '30%', bottom: '28%' } }),
  css({ lg: { left: '48%', bottom: '46%' } }),
  css({ lg: { left: '64%', bottom: '64%' } }),
  css({ lg: { left: '80%', bottom: '82%' } }),
]

const row = css({
  display: 'grid',
  gridTemplateColumns: { base: '34px 1fr auto', lg: 'auto auto auto' },
  alignItems: 'baseline',
  gap: { base: '14px', lg: '16px' },
  position: { lg: 'absolute' },
  whiteSpace: { lg: 'nowrap' },
})

const posBase = {
  fontFamily: 'display',
  fontSize: '2xs',
  letterSpacing: '0.04em',
  fontVariantNumeric: 'tabular-nums',
} as const
const pos = css({ ...posBase, color: 'textMuted' })
// accentAlt on small type: accent lands near 4.2:1 on the light ground.
const posLead = css({ ...posBase, color: 'accentAlt' })

const name = css({
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: { base: '16px', lg: '18px' },
  letterSpacing: '0.02em',
  textTransform: 'uppercase',
  color: 'text',
})

const score = css({
  fontFamily: 'display',
  fontWeight: 'bold',
  fontVariantNumeric: 'tabular-nums',
  fontSize: 'clamp(22px, 2.6vw, 34px)',
  color: 'textMuted',
})
const scoreLead = css({
  fontFamily: 'display',
  fontWeight: 'bold',
  fontVariantNumeric: 'tabular-nums',
  fontSize: 'clamp(30px, 5vw, 44px)',
  color: 'accent',
})

export function HeroBoard() {
  return (
    <section
      aria-label="Hero World Challenge leaderboard"
      className={css({
        paddingTop: { base: '40px', lg: '0' },
        paddingBottom: { base: '56px', lg: '48px' },
        paddingInline: { base: '7vw', lg: '6vw' },
        display: { base: 'flex', lg: 'block' },
        flexDirection: 'column',
        gap: '20px',
        position: { lg: 'absolute' },
        top: { lg: '16px' },
        left: { lg: '0' },
        right: { lg: '0' },
        bottom: { lg: '46vh' },
      })}
    >
      <div
        className={css({
          fontFamily: 'display',
          fontSize: '2xs',
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          color: 'accentAlt',
          borderBottomWidth: { base: '1px', lg: '0' },
          borderBottomStyle: 'solid',
          borderBottomColor: 'borderStrong',
          paddingBottom: { base: '10px', lg: '0' },
          position: { lg: 'absolute' },
          top: { lg: '0' },
          left: { lg: '6vw' },
          right: { lg: '6vw' },
        })}
      >
        Hero World Challenge · in progress
      </div>
      {BOARD.map((s, i) => (
        <div key={s.name} className={`${row} ${SAT_POS[i] ?? ''}`}>
          <span className={i === 0 ? posLead : pos}>{s.pos}</span>
          <span className={name}>{s.name}</span>
          <span className={i === 0 ? scoreLead : score}>{s.score}</span>
        </div>
      ))}
    </section>
  )
}
