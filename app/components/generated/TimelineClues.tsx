import { css } from '../../../styled-system/css'
import { timeline } from '../../content/timeline'
import { SectionHead } from './SectionHead'

type Entry = (typeof timeline)[number]

function ClueRow({ entry }: { entry: Entry }) {
  const line = [entry.role, entry.company].filter(Boolean).join(', ')
  return (
    <li
      className={css({
        display: 'grid',
        gridTemplateColumns: { base: 'minmax(0, 1fr)', md: '160px minmax(0, 1fr)' },
        columnGap: '24px',
        rowGap: '4px',
        paddingBlock: '16px',
        borderBottom: '1px solid',
        borderBottomColor: 'border',
        fontSize: '16px',
      })}
    >
      <span
        className={css({
          fontFamily: 'display',
          fontWeight: 'bold',
          fontSize: { base: '16px', md: '20px' },
          color: 'accent',
          lineHeight: '1.3',
        })}
      >
        {entry.year}
      </span>
      <div className={css({ minWidth: '0' })}>
        <span
          className={css({
            display: 'block',
            fontWeight: 'bold',
            fontSize: { base: 'base', md: 'lg' },
            lineHeight: '1.35',
          })}
        >
          {line}
        </span>
        {entry.description ? (
          <span
            className={css({
              display: 'block',
              marginTop: '6px',
              fontSize: 'sm',
              maxWidth: '58ch',
              color: 'textMuted',
            })}
          >
            {entry.description}
          </span>
        ) : null}
      </div>
    </li>
  )
}

export function TimelineClues() {
  return (
    <section className={css({ marginTop: '64px' })}>
      <SectionHead>Clues, 2006 to present</SectionHead>
      <ol className={css({ listStyle: 'none' })}>
        {timeline.map((entry) => (
          <ClueRow key={`${entry.year}${entry.role}${entry.company}`} entry={entry} />
        ))}
      </ol>
    </section>
  )
}
