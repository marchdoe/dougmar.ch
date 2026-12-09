import { css } from '../../../styled-system/css'
import { timeline } from '../../content/timeline'
import { SectionLabel } from './SectionLabel'

type Entry = (typeof timeline)[number]

function TimelineRow({ entry }: { entry: Entry }) {
  const title = [entry.role, entry.company].filter(Boolean).join(', ')
  return (
    <div
      className={css({
        borderTopWidth: '1px',
        borderTopStyle: 'solid',
        borderTopColor: 'border',
        paddingBlock: '18px',
        display: 'block',
        lg: {
          display: 'grid',
          gridTemplateColumns: '120px 1fr',
          columnGap: '24px',
          alignItems: 'baseline',
        },
      })}
    >
      <div
        className={css({
          fontSize: '14px',
          color: 'textMuted',
          fontVariantNumeric: 'tabular-nums',
          marginBottom: '4px',
          lg: { fontSize: '17px', color: 'text', marginBottom: '0' },
        })}
      >
        {entry.year}
      </div>
      <div>
        <div
          className={css({
            fontSize: { base: 'base', lg: 'lede' },
            fontWeight: 'bold',
            color: 'text',
            lineHeight: '1.35',
          })}
        >
          {title}
        </div>
        {entry.description && (
          <p
            className={css({
              marginTop: '8px',
              fontSize: '15px',
              lineHeight: '1.6',
              color: 'textMuted',
              maxWidth: '50ch',
            })}
          >
            {entry.description}
          </p>
        )}
      </div>
    </div>
  )
}

export function TimelineSection() {
  return (
    <section>
      <SectionLabel>Experience</SectionLabel>
      {timeline.map((entry) => (
        <TimelineRow key={`${entry.year}-${entry.role}-${entry.company}`} entry={entry} />
      ))}
    </section>
  )
}
