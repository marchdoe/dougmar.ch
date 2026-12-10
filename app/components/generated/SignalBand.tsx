import type { ReactNode } from 'react'
import { css } from '../../../styled-system/css'

function SignalCell({
  kicker,
  line,
  sub,
  children,
}: {
  kicker: string
  line: string
  sub: string
  children?: ReactNode
}) {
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
      <div
        className={css({
          textStyle: 'base',
          color: 'textMuted',
          lineHeight: '1.5',
          fontVariantNumeric: 'tabular-nums',
        })}
      >
        {line}
      </div>
      <div className={css({ textStyle: 'xs', color: 'textFaint', marginTop: '4px' })}>{sub}</div>
      {children}
    </div>
  )
}

export function SignalBand() {
  return (
    <section
      aria-label="Today's signals"
      className={css({
        paddingTop: '48px',
        paddingBottom: '56px',
        paddingInline: 'clamp(24px, 6vw, 112px)',
        bg: 'surface',
        borderTopWidth: '1px',
        borderTopStyle: 'solid',
        borderTopColor: 'border',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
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
      <SignalCell kicker="Daylight" line="9h 19m of 24h in Aldie" sub="43°F, partly cloudy">
        <div aria-hidden="true" className={css({ marginTop: '14px' })}>
          <div
            className={css({
              height: '12px',
              bg: 'bgAlt',
              borderWidth: '1px',
              borderStyle: 'solid',
              borderColor: 'border',
              borderRadius: 'sm',
              overflow: 'hidden',
            })}
          >
            <div className={css({ height: '100%', width: '38.8%', bg: 'accent' })} />
          </div>
          <div
            className={css({
              display: 'flex',
              justifyContent: 'space-between',
              marginTop: '6px',
              textStyle: '2xs',
              letterSpacing: '0.06em',
              color: 'textFaint',
            })}
          >
            <span>00:00</span>
            <span>38.8%</span>
            <span>24:00</span>
          </div>
        </div>
      </SignalCell>
      <SignalCell kicker="Red Wings" line="Red Wings 1, Toronto 7." sub="A loss stays quiet." />
      <SignalCell kicker="Market" line="SPY 724.75, up 0.05%" sub="Close" />
    </section>
  )
}
