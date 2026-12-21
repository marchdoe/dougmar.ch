import { css } from '../../../styled-system/css'
import { timeline } from '../../content/timeline'
import { Band } from './Band'
import { Cabinet } from './Cabinet'

type Entry = (typeof timeline)[number]

const list = css({ listStyle: 'none', paddingBottom: '8px' })

const row = css({
  display: 'grid',
  gridTemplateColumns: { base: 'minmax(0, 1fr)', md: '220px minmax(0, 1fr)' },
  columnGap: '24px',
  rowGap: '4px',
  alignItems: { md: 'baseline' },
  paddingBlock: '18px',
  '& + &': { borderTop: '3px solid', borderTopColor: 'borderStrong' },
})

const year = css({
  fontFamily: { base: 'body', md: 'display' },
  fontSize: { base: '14px', md: '28px' },
  fontWeight: { base: '700', md: '400' },
  letterSpacing: { base: '0.1em', md: '0.01em' },
  lineHeight: '1.1',
  textTransform: 'uppercase',
  color: { base: 'textMuted', md: 'text' },
})

const role = css({ fontSize: '17px', fontWeight: '700', lineHeight: '1.35', color: 'text' })
const company = css({ fontSize: '16px', color: 'textMuted' })
const desc = css({
  fontSize: '16px',
  lineHeight: '1.55',
  marginTop: '8px',
  maxWidth: '34em',
  color: 'text',
})

function TimelineRow({ entry }: { entry: Entry }) {
  return (
    <li className={row}>
      <div className={year}>{entry.year}</div>
      <div>
        <div className={role}>{entry.role}</div>
        <div className={company}>{entry.company}</div>
        {entry.description ? <p className={desc}>{entry.description}</p> : null}
      </div>
    </li>
  )
}

export function StatSheet() {
  return (
    <Band id="career-h" title="Career" note={`${timeline.length} roles`}>
      <Cabinet>
        <ol className={list}>
          {timeline.map((e) => (
            <TimelineRow key={`${e.year}-${e.role}-${e.company}`} entry={e} />
          ))}
        </ol>
      </Cabinet>
    </Band>
  )
}
