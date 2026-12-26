import { css } from '../../../styled-system/css'
import { timeline } from '../../content/timeline'
import { SectionHead } from './Snow'
import { Treeline, TreeSet } from './Trees'

type Entry = (typeof timeline)[number]

const startYear = (entry: Entry) => Number(entry.year.slice(0, 4))
const newestFirst = [...timeline].sort((a, b) => startYear(b) - startYear(a))

const edgeTrees = Array.from({ length: 14 }, (_, i) => `translate(8 ${i * 190 + 24}) scale(.58)`)

const inner = css({
  position: 'relative',
  maxWidth: '1440px',
  marginInline: 'auto',
  paddingInline: { base: '20px', xl: '64px' },
})

const slope = css({
  position: 'relative',
  paddingLeft: { base: '44px', xl: '128px' },
  paddingRight: { base: '0', xl: '260px' },
  paddingBlock: { base: '48px', xl: '72px' },
  _before: {
    content: '""',
    position: 'absolute',
    top: '0',
    bottom: '0',
    left: '0',
    width: { base: '24px', xl: '72px' },
    bg: 'field',
  },
})

const edge = css({
  display: { base: 'none', xl: 'block' },
  position: 'absolute',
  right: '0',
  top: '0',
  width: '260px',
  height: '100%',
})

const list = css({
  margin: '0',
  marginTop: '24px',
  padding: '0',
  listStyle: 'none',
  display: 'flex',
  flexDirection: 'column',
  gap: { base: '32px', xl: '40px' },
})

const row = css({
  position: 'relative',
  display: 'grid',
  gridTemplateColumns: { base: 'minmax(0, 1fr)', xl: '240px minmax(0, 1fr)' },
  columnGap: '32px',
  rowGap: '4px',
  _before: {
    content: '""',
    position: 'absolute',
    left: { base: '-38px', xl: '-100px' },
    top: { base: '6px', xl: '7px' },
    width: { base: '12px', xl: '16px' },
    height: { base: '12px', xl: '16px' },
    transform: 'rotate(45deg)',
    bg: 'surface',
  },
})

const year = css({
  fontFamily: 'display',
  fontWeight: 'normal',
  fontSize: { base: '16px', xl: '20px' },
  lineHeight: '1.5',
  color: 'accent',
})

const role = css({ margin: '0', fontSize: '18px', lineHeight: '1.5', fontWeight: '500' })
const company = css({ margin: '0', fontSize: '18px', lineHeight: '1.5', color: 'textMuted' })
const description = css({
  margin: '0',
  marginTop: '8px',
  maxWidth: '50ch',
  fontSize: '16px',
  lineHeight: '1.6',
})

function TimelineRow({ entry }: { entry: Entry }) {
  return (
    <li className={row}>
      <span className={year}>{entry.year}</span>
      <div>
        <p className={role}>{entry.role}</p>
        <p className={company}>{entry.company}</p>
        {entry.description ? <p className={description}>{entry.description}</p> : null}
      </div>
    </li>
  )
}

export function TimelineRun() {
  return (
    <section className={css({ bg: 'surface', color: 'text' })}>
      <div className={css({ bg: 'field' })}>
        <Treeline />
      </div>
      <div className={inner}>
        <svg className={edge} aria-hidden="true">
          <TreeSet shape="field" at={edgeTrees} tone="understory" />
        </svg>
        <div className={slope}>
          <SectionHead>Timeline</SectionHead>
          <ol className={list}>
            {newestFirst.map((entry) => (
              <TimelineRow key={`${entry.year} ${entry.role} ${entry.company}`} entry={entry} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
