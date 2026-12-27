import { css } from '../../../styled-system/css'
import { timeline } from '../../content/timeline'
import { SectionHead } from './SectionHead'

type Entry = (typeof timeline)[number]

const row = css({
  position: 'relative',
  display: 'grid',
  gridTemplateColumns: { base: 'minmax(0, 1fr)', md: '200px minmax(0, 1fr)' },
  columnGap: '24px',
  rowGap: '4px',
  paddingLeft: '44px',
  paddingBottom: '32px',
  _before: {
    content: '""',
    position: 'absolute',
    left: '0',
    top: '14px',
    width: '32px',
    height: '4px',
    bg: 'borderStrong',
  },
})

function TimelineRow({ entry }: { entry: Entry }) {
  return (
    <li className={row}>
      <div
        className={css({
          textStyle: 'lg',
          fontFamily: 'display',
          fontWeight: 'bold',
          lineHeight: '32px',
        })}
      >
        {entry.year}
      </div>
      <div className={css({ minWidth: '0' })}>
        <div
          className={css({
            textStyle: { base: 'base', md: 'md' },
            fontWeight: 'bold',
            lineHeight: { base: '1.4', md: '32px' },
          })}
        >
          {entry.role}
        </div>
        <div className={css({ textStyle: 'base', color: 'textMuted' })}>{entry.company}</div>
        {entry.description ? (
          <p
            className={css({
              textStyle: 'base',
              lineHeight: '1.5',
              maxWidth: '50ch',
              margin: '0',
              marginTop: '8px',
            })}
          >
            {entry.description}
          </p>
        ) : null}
      </div>
    </li>
  )
}

export function AboutTimeline() {
  return (
    <section>
      <SectionHead>Timeline</SectionHead>
      <ol
        className={css({
          listStyle: 'none',
          margin: '0',
          padding: '0',
          borderLeft: '2px solid',
          borderLeftColor: 'borderStrong',
        })}
      >
        {timeline.map((entry) => (
          <TimelineRow key={`${entry.year}-${entry.company}-${entry.role}`} entry={entry} />
        ))}
      </ol>
    </section>
  )
}
