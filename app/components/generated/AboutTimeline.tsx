import { css } from '../../../styled-system/css'
import { timeline } from '../../content/timeline'

type Entry = (typeof timeline)[number]

const rows = css({
  listStyle: 'none',
  marginTop: '0px',
  marginBottom: '0px',
  paddingLeft: '0px',
})

const row = css({
  position: 'relative',
  marginRight: { base: '20px', md: '32px', xl: '48px' },
  borderTop: '2px solid',
  borderTopColor: 'accent',
  paddingTop: '10px',
  paddingBottom: { base: '32px', md: '40px' },
  paddingLeft: { base: '20px', md: '28px', xl: '72px' },
  display: { md: 'grid' },
  gridTemplateColumns: { md: '148px minmax(0, 1fr)' },
  columnGap: { md: '24px' },
  _before: {
    content: '""',
    position: 'absolute',
    left: { base: '0px', md: '-8px' },
    top: '-2px',
    width: '16px',
    height: '2px',
    bg: 'text',
  },
})

const year = css({
  fontSize: '15px',
  lineHeight: { base: '22px', md: '30px' },
  fontWeight: 'bold',
  fontVariantNumeric: 'tabular-nums',
  color: 'accent',
})

const role = css({
  marginTop: '0px',
  marginBottom: '0px',
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: { base: '16px', md: '22px' },
  lineHeight: { base: '22px', md: '30px' },
  color: 'text',
})

const company = css({
  fontSize: '16px',
  lineHeight: '24px',
  fontWeight: 'bold',
  color: 'textMuted',
})

const copy = css({ marginTop: '10px', maxWidth: '48ch', fontSize: '16px', lineHeight: '25px' })

const bulletList = css({
  marginTop: '10px',
  marginBottom: '0px',
  maxWidth: '48ch',
  paddingLeft: '18px',
  listStyleType: 'disc',
  fontSize: '16px',
  lineHeight: '25px',
})

function TimelineRow({ entry }: { entry: Entry }) {
  const bullets = entry.bullets ?? []
  return (
    <li className={row}>
      <div className={year}>{entry.year}</div>
      <div className={css({ minWidth: '0px' })}>
        <h3 className={role}>{entry.role}</h3>
        <div className={company}>{entry.company}</div>
        {entry.description ? <p className={copy}>{entry.description}</p> : null}
        {bullets.length > 0 ? (
          <ul className={bulletList}>
            {bullets.map((bullet) => (
              <li key={bullet} className={css({ marginBottom: '6px' })}>
                {bullet}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </li>
  )
}

const head = css({
  marginTop: { base: '56px', md: '72px' },
  marginBottom: '16px',
  paddingLeft: { base: '20px', md: '28px', xl: '72px' },
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: { base: '26px', md: '32px' },
  lineHeight: { base: '32px', md: '40px' },
  letterSpacing: '-0.02em',
})

export function AboutTimeline() {
  return (
    <section>
      <h2 className={head}>Experience</h2>
      <ol className={rows}>
        {timeline.map((entry) => (
          <TimelineRow key={`${entry.year} ${entry.company} ${entry.role}`} entry={entry} />
        ))}
      </ol>
    </section>
  )
}
