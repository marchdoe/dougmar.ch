import { css } from '../../../styled-system/css'
import { timeline } from '../../content/timeline'
import { Rail } from './Rail'

type Entry = (typeof timeline)[number]

const row = css({
  display: 'grid',
  gridTemplateColumns: {
    base: 'minmax(0, 1fr)',
    sm: '220px minmax(0, 1fr)',
    xl: '300px minmax(0, 1fr) minmax(0, 1fr)',
  },
  columnGap: { base: '0px', sm: '24px', xl: '40px' },
  rowGap: '4px',
  alignItems: 'baseline',
  paddingBlock: { base: '18px', xl: '24px' },
  borderBottomWidth: '1px',
  borderBottomStyle: 'solid',
  borderBottomColor: 'border',
})

function TimelineRow({ entry }: { entry: Entry }) {
  return (
    <li className={row}>
      <div
        className={css({
          fontFamily: 'display',
          fontSize: { base: '20px', sm: '26px', xl: '32px' },
          lineHeight: '1.12',
          color: 'accent',
        })}
      >
        {entry.year}
      </div>
      <div className={css({ fontSize: '18px', lineHeight: '1.5' })}>
        <div className={css({ fontWeight: '600' })}>{entry.role}</div>
        {entry.description ? (
          <p className={css({ maxWidth: '50ch', marginTop: '4px', color: 'textMuted' })}>
            {entry.description}
          </p>
        ) : null}
      </div>
      <div
        className={css({
          fontSize: '18px',
          lineHeight: '1.5',
          color: 'textMuted',
          gridColumnStart: { base: 'auto', sm: '2', xl: 'auto' },
        })}
      >
        {entry.company}
      </div>
    </li>
  )
}

export function CareerTimeline() {
  return (
    <section aria-label="Career">
      <Rail>
        <ol
          className={css({
            listStyle: 'none',
            paddingTop: { base: '20px', xl: '40px' },
            paddingBottom: { base: '48px', xl: '84px' },
          })}
        >
          {timeline.map((entry) => (
            <TimelineRow key={`${entry.year} ${entry.role} ${entry.company}`} entry={entry} />
          ))}
        </ol>
      </Rail>
    </section>
  )
}
