import { css } from '../../../styled-system/css'
import { HeroCenter } from './HeroCenter'
import { Leaderboard } from './Leaderboard'

function HeroQuote() {
  return (
    <aside
      className={css({
        paddingTop: '36px',
        paddingBottom: '40px',
        paddingInline: 'clamp(24px, 6vw, 112px)',
        borderTopWidth: { base: '1px', lg: '0' },
        borderTopStyle: 'solid',
        borderTopColor: 'border',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: '18px',
        gridColumn: { lg: '1' },
        gridRow: { lg: '1' },
      })}
    >
      <blockquote
        className={css({
          fontFamily: 'display',
          fontStyle: 'italic',
          fontWeight: 'light',
          fontSize: 'clamp(18px, 2.1vw, 23px)',
          lineHeight: '1.28',
          color: 'textMuted',
          maxWidth: '28ch',
        })}
      >
        “I can't change the direction of the wind, but I can adjust my sails to always reach my
        destination.”
      </blockquote>
      <div
        className={css({
          textStyle: '2xs',
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          color: 'textFaint',
        })}
      >
        Colin R. Davis
      </div>
    </aside>
  )
}

export function HomeHero() {
  return (
    <section
      className={css({
        display: 'grid',
        gridTemplateColumns: { base: '1fr', lg: '0.85fr 1fr 1.28fr' },
        alignItems: 'stretch',
        bg: 'bg',
        minHeight: { lg: '88vh' },
      })}
    >
      <HeroCenter />
      <HeroQuote />
      <Leaderboard />
    </section>
  )
}
