import { css } from '../../../styled-system/css'
import { timeline } from '../../content/timeline'
import { RevealSection } from './RevealSection'
import { SectionHead } from './SectionHead'

type Entry = (typeof timeline)[number]

function TimelineRow({ entry }: { entry: Entry }) {
  const title = [entry.role, entry.company].filter(Boolean).join(', ')
  return (
    <li
      className={css({
        display: 'grid',
        gridTemplateColumns: { base: 'minmax(0, 1fr)', lg: 'minmax(0, 1fr) 180px' },
        columnGap: '20px',
        rowGap: '4px',
        paddingBlock: '18px',
        borderTopWidth: '1px',
        borderTopStyle: 'solid',
        borderTopColor: 'border',
        fontSize: 'base',
      })}
    >
      <span
        className={css({
          gridColumn: { lg: '2' },
          gridRow: { lg: '1 / span 2' },
          alignSelf: { lg: 'center' },
          fontFamily: 'display',
          fontSize: { base: 'sm', lg: 'md' },
          color: 'textMuted',
          whiteSpace: 'nowrap',
          fontVariantNumeric: 'tabular-nums',
        })}
      >
        {entry.year}
      </span>
      <span
        className={css({
          gridColumn: { lg: '1' },
          gridRow: { lg: '1' },
          fontFamily: 'display',
          fontWeight: 'bold',
          fontSize: { base: 'base', lg: '40px' },
          lineHeight: 'snug',
          color: 'text',
        })}
      >
        {title}
      </span>
      {entry.description ? (
        <p
          className={css({
            gridColumn: { lg: '1' },
            gridRow: { lg: '2' },
            fontSize: 'sm',
            color: 'textMuted',
            maxWidth: '50ch',
          })}
        >
          {entry.description}
        </p>
      ) : null}
    </li>
  )
}

export function TimelineSection() {
  return (
    <RevealSection>
      <div
        className={css({
          paddingTop: { base: '48px', lg: '64px' },
          paddingInline: { base: '5vw', lg: '6vw' },
        })}
      >
        <SectionHead>Experience</SectionHead>
        <ul
          className={css({
            listStyle: 'none',
            margin: '0',
            padding: '0',
            borderBottomWidth: '1px',
            borderBottomStyle: 'solid',
            borderBottomColor: 'border',
          })}
        >
          {timeline.map((entry) => (
            <TimelineRow key={`${entry.year}-${entry.role}`} entry={entry} />
          ))}
        </ul>
      </div>
    </RevealSection>
  )
}
