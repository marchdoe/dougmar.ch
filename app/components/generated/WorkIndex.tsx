import { css } from '../../../styled-system/css'
import { experiments, featuredProject, selectedWork } from '../../content/projects'
import { WorkRow } from './WorkRow'
import { YearScale } from './YearScale'

const LIST = [...(featuredProject ? [featuredProject] : []), ...selectedWork, ...experiments]
const YEARS = LIST.map((p) => p.year)
const FROM = Math.min(2008, ...YEARS)
const TO = Math.max(2026, ...YEARS)

export function WorkIndex() {
  return (
    <section
      aria-labelledby="work-h"
      className={css({
        bg: 'field',
        color: 'fieldInk',
        paddingTop: { base: '56px', sm: '72px', lg: '104px' },
        paddingBottom: { base: '64px', sm: '88px', lg: '120px' },
        paddingInline: { base: '20px', sm: '40px', lg: '64px' },
      })}
    >
      <div
        className={css({
          display: 'flex',
          alignItems: 'baseline',
          justifyContent: 'space-between',
          gap: '16px',
        })}
      >
        <h2
          id="work-h"
          className={css({
            fontFamily: 'display',
            fontWeight: 'light',
            fontSize: { base: '56px', lg: '88px' },
            lineHeight: '1',
            letterSpacing: '-0.02em',
          })}
        >
          Work
        </h2>
        <span
          className={css({
            fontFamily: 'display',
            fontSize: { base: '22px', lg: '30px' },
            color: 'fieldInkMuted',
            whiteSpace: 'nowrap',
          })}
        >
          {`${FROM}\u2013${TO}`}
        </span>
      </div>
      <YearScale
        from={FROM}
        to={TO}
        marks={YEARS}
        labels={false}
        tone="field"
        className={css({ marginTop: { base: '14px', lg: '20px' } })}
      />
      <ol>
        {LIST.map((p, i) => (
          <WorkRow key={p.slug} project={p} index={i + 1} />
        ))}
      </ol>
    </section>
  )
}
