import { css } from '../../../styled-system/css'

const scores = [
  { team: 'Pistons vs. Jazz', fig: '113–98', won: true },
  { team: 'Red Wings vs. Sabres', fig: '2–0', won: true },
  { team: 'Lions vs. Packers', fig: '35–39', won: false },
]

function Score({ team, fig, won }: { team: string; fig: string; won: boolean }) {
  return (
    <div
      className={css({
        display: 'flex',
        flexDirection: 'column',
        rowGap: '6px',
        borderTopWidth: '2px',
        borderTopStyle: 'solid',
        borderColor: 'borderStrong',
        paddingTop: '14px',
      })}
    >
      <span
        className={css({
          fontFamily: 'body',
          textStyle: 'sm',
          fontWeight: 'semibold',
          letterSpacing: 'wide',
          textTransform: 'uppercase',
          color: 'textMuted',
        })}
      >
        {team}
      </span>
      <span
        className={css({
          fontFamily: 'display',
          lineHeight: '0.9',
          fontVariantNumeric: 'tabular-nums',
          letterSpacing: '-0.01em',
          fontWeight: won ? 'black' : 'bold',
          color: won ? 'accent' : 'textFaint',
          fontSize: won ? 'clamp(3rem, 9vw, 6.5rem)' : 'clamp(2rem, 5vw, 3.4rem)',
        })}
      >
        {fig}
      </span>
      <span
        className={css({
          fontFamily: 'body',
          textStyle: 'sm',
          fontWeight: 'bold',
          letterSpacing: 'wider',
          textTransform: 'uppercase',
          color: won ? 'accent' : 'textFaint',
        })}
      >
        {won ? 'Won' : 'Lost'}
      </span>
    </div>
  )
}

export function WeekendScores() {
  return (
    <section
      aria-label="This weekend in Detroit"
      className={css({
        bg: 'bg',
        color: 'text',
        paddingBlock: 'clamp(40px, 6vw, 76px)',
        paddingInline: '6vw',
        '@supports (animation-timeline: view())': {
          animationName: 'rise',
          animationTimeline: 'view()',
          animationRange: 'entry 0% entry 40%',
          animationFillMode: 'both',
        },
      })}
    >
      <h2
        className={css({
          fontFamily: 'display',
          fontWeight: 'bold',
          textTransform: 'uppercase',
          textStyle: '2xl',
          color: 'text',
          marginBottom: 'clamp(24px, 3vw, 40px)',
        })}
      >
        This weekend in Detroit
      </h2>
      <div
        className={css({
          display: 'grid',
          gridTemplateColumns: { base: '1fr', md: 'repeat(3, 1fr)' },
          alignItems: { md: 'end' },
          gap: 'clamp(22px, 3vw, 40px)',
        })}
      >
        {scores.map((s) => (
          <Score key={s.team} team={s.team} fig={s.fig} won={s.won} />
        ))}
      </div>
    </section>
  )
}
