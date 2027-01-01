import { css } from '../../../styled-system/css'
import { timeline } from '../../content/timeline'

type Entry = (typeof timeline)[number]

const sheet = css({
  bg: 'surface',
  borderTop: '3px solid',
  borderTopColor: 'borderStrong',
  paddingTop: { base: '32px', xl: '40px' },
  paddingBottom: { base: '16px', xl: '24px' },
  paddingInline: { base: '16px', md: '28px', xl: '32px' },
})

const heading = css({
  fontFamily: 'display',
  fontWeight: 'normal',
  textTransform: 'uppercase',
  fontSize: '40px',
  lineHeight: '1',
  marginBottom: { base: '16px', md: '24px' },
})

const row = css({
  borderTop: '1px solid',
  borderTopColor: 'borderStrong',
  display: 'grid',
  gridTemplateColumns: { base: 'minmax(0, 1fr)', md: 'minmax(0, 4fr) minmax(0, 8fr)' },
  columnGap: '32px',
  rowGap: '4px',
  alignItems: 'baseline',
  paddingBlock: { base: '16px', md: '14px' },
})

const years = css({ display: 'flex', alignItems: 'baseline', gap: { base: '6px', md: '10px' } })

const startYear = css({
  fontFamily: 'display',
  fontSize: { base: '24px', md: '56px' },
  lineHeight: '1',
})

const range = css({ fontSize: { base: '16px', md: '18px' }, color: 'textFaint' })
const role = css({ fontSize: { base: '16px', md: '20px' }, lineHeight: '1.4', fontWeight: '600' })
const company = css({ fontSize: { base: '16px', md: '18px' }, lineHeight: '1.4' })
const description = css({
  fontSize: '16px',
  lineHeight: '1.55',
  maxWidth: '50ch',
  marginTop: '8px',
})

function TimelineRow({ entry }: { entry: Entry }) {
  const [start, ...rest] = entry.year.split(' ')
  return (
    <li className={row}>
      <div className={years}>
        <span className={startYear}>{start}</span>
        {rest.length > 0 ? <span className={range}>{rest.join(' ')}</span> : null}
      </div>
      <div className={css({ minWidth: '0' })}>
        <div className={role}>{entry.role}</div>
        <div className={company}>{entry.company}</div>
        {entry.description ? <p className={description}>{entry.description}</p> : null}
      </div>
    </li>
  )
}

export function TimelineSheet() {
  return (
    <section className={sheet}>
      <h2 className={heading}>Timeline</h2>
      <ul>
        {timeline.map((entry) => (
          <TimelineRow key={`${entry.year} ${entry.company} ${entry.role}`} entry={entry} />
        ))}
      </ul>
    </section>
  )
}
