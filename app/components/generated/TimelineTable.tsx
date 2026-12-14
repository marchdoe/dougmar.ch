import { css } from '../../../styled-system/css'
import { timeline } from '../../content/timeline'

const headRow = css({
  display: { base: 'none', md: 'grid' },
  gridTemplateColumns: '120px 1fr 1fr',
  columnGap: '4',
  bg: 'accent',
  color: 'accentText',
  paddingTop: '7px',
  paddingBottom: '6px',
  paddingInline: { base: '12px', sm: '18px', xl: '22px' },
  fontSize: '2xs',
  fontWeight: 'bold',
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
})

const row = css({
  display: 'grid',
  gridTemplateColumns: { base: '1fr', md: '120px 1fr 1fr' },
  columnGap: '4',
  rowGap: '1',
  alignItems: 'baseline',
  paddingBlock: '3',
  paddingInline: { base: '12px', sm: '18px', xl: '22px' },
  borderBottom: '1px solid',
  borderBottomColor: 'border',
  _last: { borderBottomWidth: '2px', borderBottomColor: 'borderStrong' },
})

const year = css({
  fontSize: '15px',
  fontWeight: 'bold',
  color: 'textMuted',
  minWidth: { md: '120px' },
})
const role = css({ fontSize: { base: 'sm', md: '15px' }, color: 'text', lineHeight: '1.45' })
const company = css({
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: { base: 'base', md: '21px' },
  lineHeight: '1.15',
  color: 'text',
})
const desc = css({
  marginTop: '1',
  marginBottom: '0',
  gridColumn: { md: '2 / -1' },
  fontSize: 'sm',
  color: 'textMuted',
  maxWidth: '60ch',
})

type Entry = (typeof timeline)[number]

function TimelineRow({ entry }: { entry: Entry }) {
  return (
    <div className={row}>
      <div className={year}>{entry.year}</div>
      <div className={role}>{entry.role}</div>
      <div className={company}>{entry.company}</div>
      {entry.description ? <p className={desc}>{entry.description}</p> : null}
    </div>
  )
}

export function TimelineTable() {
  return (
    <div>
      <div className={headRow} aria-hidden="true">
        <span>Yr</span>
        <span>Role</span>
        <span>Company</span>
      </div>
      {timeline.map((entry) => (
        <TimelineRow key={`${entry.year}-${entry.company}-${entry.role}`} entry={entry} />
      ))}
    </div>
  )
}
