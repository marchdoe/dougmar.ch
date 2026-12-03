import { css } from '../../../styled-system/css'
import { timeline } from '../../content/timeline'
import { ZoneHead } from './ZoneHead'

type Entry = (typeof timeline)[number]

function TimelineRow({ entry }: { entry: Entry }) {
  const head = [entry.role, entry.company].filter(Boolean).join(', ')
  return (
    <div
      className={css({
        display: 'grid',
        gridTemplateColumns: { base: 'minmax(0, 1fr)', md: '150px minmax(0, 1fr)' },
        columnGap: '5',
        rowGap: '1',
        paddingBlock: '4',
        borderBottomWidth: '1px',
        borderBottomStyle: 'solid',
        borderBottomColor: 'border',
      })}
    >
      <span
        className={css({
          textStyle: 'sm',
          fontWeight: 'bold',
          color: 'accent',
          fontVariantNumeric: 'tabular-nums',
        })}
      >
        {entry.year}
      </span>
      <div className={css({ minWidth: '0' })}>
        <div
          className={css({
            fontFamily: 'display',
            textStyle: { base: 'base', md: 'md' },
            color: 'text',
          })}
        >
          {head}
        </div>
        {entry.description ? (
          <p
            className={css({
              marginTop: '2',
              textStyle: 'base',
              lineHeight: 'normal',
              color: 'textMuted',
              maxWidth: '56ch',
            })}
          >
            {entry.description}
          </p>
        ) : null}
      </div>
    </div>
  )
}

export function TimelineLedger() {
  return (
    <section
      className={css({
        bg: 'bgAlt',
        paddingBlock: 'clamp(40px, 8vh, 96px)',
        paddingInline: 'clamp(24px, 6vw, 112px)',
        '@supports (animation-timeline: view())': {
          animationName: 'rise',
          animationTimeline: 'view()',
          animationRange: 'entry 0% entry 40%',
          animationFillMode: 'both',
        },
      })}
    >
      <ZoneHead label="The record" count={`${timeline.length} entries`} />
      {timeline.map((entry) => (
        <TimelineRow key={`${entry.year}-${entry.company}-${entry.role}`} entry={entry} />
      ))}
    </section>
  )
}
