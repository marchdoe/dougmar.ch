import type { ReactNode } from 'react'
import { css } from '../../../styled-system/css'
import { personal } from '../../content/about'

function Cell({ kicker, children }: { kicker: string; children: ReactNode }) {
  return (
    <div>
      <div
        className={css({
          textStyle: '2xs',
          letterSpacing: '0.16em',
          textTransform: 'uppercase',
          color: 'accent',
          fontWeight: 'semibold',
          marginBottom: '10px',
        })}
      >
        {kicker}
      </div>
      {children}
    </div>
  )
}

const line = css({ textStyle: 'base', color: 'textMuted', lineHeight: '1.5' })

export function PersonalBand() {
  return (
    <section
      aria-label="Off the clock"
      className={css({
        paddingTop: '48px',
        paddingBottom: '56px',
        paddingInline: 'clamp(24px, 6vw, 112px)',
        bg: 'surface',
        borderTopWidth: '1px',
        borderTopStyle: 'solid',
        borderTopColor: 'border',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        rowGap: '40px',
        columnGap: '48px',
        '@supports (animation-timeline: view())': {
          animationName: 'rise',
          animationTimeline: 'view()',
          animationRange: 'entry 0% entry 40%',
          animationFillMode: 'both',
        },
      })}
    >
      <Cell kicker="Holes in one">
        <div
          className={css({
            fontFamily: 'display',
            fontStyle: 'italic',
            fontWeight: 'light',
            textStyle: '4xl',
            lineHeight: '0.9',
            color: 'accent',
            WebkitTextFillColor: 'transparent',
            WebkitTextStroke: '2px currentColor',
          })}
        >
          {personal.holesInOne}
        </div>
      </Cell>
      <Cell kicker="Sport">
        <div className={line}>{personal.sport}</div>
      </Cell>
      <Cell kicker="Teams">
        <div className={line}>{personal.teams.join(', ')}</div>
      </Cell>
      <Cell kicker="Current focus">
        <div className={line}>{personal.currentFocus}</div>
      </Cell>
    </section>
  )
}
