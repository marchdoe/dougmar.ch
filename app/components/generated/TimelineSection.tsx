import { css } from '../../../styled-system/css'
import { timeline } from '../../content/timeline'
import { pct } from './chapters'
import { SectionHead } from './SectionHead'
import { Track } from './Track'

type Entry = (typeof timeline)[number]

function startYear(label: string): number {
  const m = /\d{4}/.exec(label)
  return m ? Number(m[0]) : Number.NaN
}

function TimelineRow({ entry }: { entry: Entry }) {
  const who = [entry.role, entry.company].filter(Boolean).join(', ')
  return (
    <li
      className={css({
        display: { base: 'block', md: 'grid' },
        gridTemplateColumns: { md: '160px 1fr' },
        columnGap: '24px',
        paddingBlock: '20px',
        borderTop: '1px solid',
        borderTopColor: 'border',
      })}
    >
      <div>
        <span
          className={css({
            display: 'inline-block',
            bg: 'field',
            color: 'fieldInk',
            fontWeight: 'bold',
            fontSize: 'xs',
            letterSpacing: 'wide',
            paddingBlock: '3px',
            paddingInline: '8px',
          })}
        >
          {entry.year}
        </span>
      </div>
      <div>
        <h3
          className={css({
            fontFamily: 'display',
            fontStyle: 'italic',
            fontWeight: 'bold',
            fontSize: { base: 'base', md: 'xl' },
            lineHeight: '1.15',
            marginTop: { base: '10px', md: '0' },
            color: 'text',
          })}
        >
          {who}
        </h3>
        {entry.description ? (
          <p
            className={css({
              fontSize: 'base',
              lineHeight: '1.55',
              maxWidth: '50ch',
              marginTop: '8px',
              color: 'text',
            })}
          >
            {entry.description}
          </p>
        ) : null}
      </div>
    </li>
  )
}

export function TimelineSection() {
  const starts = timeline.map((e) => startYear(e.year)).filter((y) => !Number.isNaN(y))
  const min = Math.min(...starts)
  const max = Math.max(...starts, min + 1)
  const ticks = timeline.map((e) => ({
    key: `${e.year}-${e.company}-${e.role}`,
    x: pct(startYear(e.year), min, max),
  }))
  return (
    <section
      aria-labelledby="career-head"
      className={css({
        bg: 'bg',
        color: 'text',
        paddingInline: { base: '16px', md: '32px', xl: '56px' },
        paddingTop: { base: '40px', md: '64px' },
        paddingBottom: { base: '40px', md: '64px' },
      })}
    >
      <SectionHead id="career-head" title="Career" note={`${timeline.length} roles`} />
      <div className={css({ marginTop: '12px' })}>
        <Track ticks={ticks} />
      </div>
      <div
        aria-hidden="true"
        className={css({
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: '2xs',
          fontWeight: 'bold',
          letterSpacing: 'wider',
          color: 'textFaint',
          marginTop: '10px',
          marginBottom: '24px',
        })}
      >
        <span>{min}</span>
        <span>{max}</span>
      </div>
      <ol className={css({ listStyle: 'none' })}>
        {timeline.map((e) => (
          <TimelineRow key={`${e.year}-${e.company}-${e.role}`} entry={e} />
        ))}
      </ol>
    </section>
  )
}
