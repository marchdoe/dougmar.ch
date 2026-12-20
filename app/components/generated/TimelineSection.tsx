import { css } from '../../../styled-system/css'
import { timeline } from '../../content/timeline'
import { TimelineRow } from './TimelineRow'
import { YearScale } from './YearScale'

const STARTS = timeline
  .map((e) => Number.parseInt(e.year.slice(0, 4), 10))
  .filter((n) => Number.isFinite(n))
const FROM = Math.min(2026, ...STARTS)
const TO = Math.max(2026, ...STARTS)

export function TimelineSection() {
  return (
    <section
      aria-labelledby="exp-h"
      className={css({
        bg: 'bg',
        color: 'text',
        paddingInline: { base: '20px', sm: '40px', lg: '64px' },
        paddingBottom: { base: '64px', lg: '104px' },
      })}
    >
      <h2
        id="exp-h"
        className={css({
          fontFamily: 'display',
          fontWeight: 'light',
          fontSize: { base: '40px', lg: '64px' },
          lineHeight: '1',
          letterSpacing: '-0.02em',
        })}
      >
        Experience
      </h2>
      <div
        className={css({
          display: { base: 'none', lg: 'block' },
          marginTop: '24px',
          marginBottom: '32px',
        })}
      >
        <YearScale
          from={FROM}
          to={TO}
          marks={STARTS}
          labels
          tone="ground"
          className={css({ width: '100%' })}
        />
      </div>
      <div
        className={css({
          marginTop: { base: '24px', lg: '0' },
          borderBottom: '1px solid',
          borderBottomColor: 'border',
        })}
      >
        {timeline.map((e) => (
          <TimelineRow key={`${e.year}-${e.role}-${e.company}`} entry={e} />
        ))}
      </div>
    </section>
  )
}
