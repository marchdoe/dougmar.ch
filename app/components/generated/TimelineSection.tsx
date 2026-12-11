import { css } from '../../../styled-system/css'
import { timeline } from '../../content/timeline'
import { RevealSection } from './RevealSection'
import { SectionHead } from './SectionHead'

type Entry = (typeof timeline)[number]

const rowClass = css({
  display: 'grid',
  gridTemplateColumns: { base: '1fr', lg: '160px minmax(0, 1fr)' },
  columnGap: '24px',
  rowGap: '4px',
  paddingBlock: '14px',
  borderTop: '1px solid',
  borderTopColor: 'surface',
  _last: { borderBottom: '1px solid', borderBottomColor: 'surface' },
})

function TimelineRow({ entry }: { entry: Entry }) {
  const head = [entry.role, entry.company].filter(Boolean).join(', ')
  return (
    <li className={rowClass}>
      <span
        className={css({
          fontFamily: 'display',
          fontSize: 'sm',
          color: 'accent',
          fontVariantNumeric: 'tabular-nums',
          paddingTop: { lg: '6px' },
        })}
      >
        {entry.year}
      </span>
      <div>
        <div
          className={css({
            fontFamily: { base: 'body', lg: 'display' },
            textTransform: { base: 'none', lg: 'uppercase' },
            fontSize: { base: 'base', lg: 'xl' },
            lineHeight: 'snug',
            fontWeight: 'normal',
            color: 'text',
          })}
        >
          {head}
        </div>
        {entry.description ? (
          <p
            className={css({
              fontSize: 'base',
              color: 'textMuted',
              maxWidth: '60ch',
              marginTop: '6px',
              marginBottom: '0',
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
  return (
    <RevealSection tone="alt" label="Experience">
      <SectionHead title="Experience" sub="2006 to present" />
      <ol className={css({ listStyle: 'none', margin: '0', padding: '0' })}>
        {timeline.map((e) => (
          <TimelineRow key={`${e.year}-${e.role}-${e.company}`} entry={e} />
        ))}
      </ol>
    </RevealSection>
  )
}
