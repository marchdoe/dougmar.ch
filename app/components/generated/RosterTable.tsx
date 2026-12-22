import { css } from '../../../styled-system/css'
import { timeline } from '../../content/timeline'

type Entry = (typeof timeline)[number]

const sectionHead = css({
  fontFamily: 'display',
  fontWeight: 'bold',
  textStyle: 'xl',
  marginTop: '48px',
  marginBottom: '16px',
})

const headRow = css({
  display: { base: 'none', md: 'grid' },
  gridTemplateColumns: '140px minmax(0, 1fr) minmax(0, 1fr)',
  columnGap: '24px',
  paddingBottom: '10px',
  borderBottomStyle: 'solid',
  borderBottomWidth: '3px',
  borderBottomColor: 'borderStrong',
  fontFamily: 'display',
  fontSize: '14px',
  fontWeight: 'bold',
  letterSpacing: '0.1em',
  textTransform: 'uppercase',
  color: 'textMuted',
})

const row = css({
  listStyle: 'none',
  display: { base: 'block', md: 'grid' },
  gridTemplateColumns: { md: '140px minmax(0, 1fr) minmax(0, 1fr)' },
  columnGap: '24px',
  alignItems: 'baseline',
  paddingBlock: '16px',
  borderBottomStyle: 'solid',
  borderBottomWidth: '1px',
  borderBottomColor: 'border',
})

function RosterRow({ e }: { e: Entry }) {
  return (
    <li className={row}>
      <div className={css({ fontSize: '14px', fontWeight: 'bold', color: 'textMuted' })}>
        {e.year}
      </div>
      <div
        className={css({
          fontFamily: 'display',
          fontWeight: 'bold',
          fontSize: { base: 'base', md: 'lg' },
          marginTop: { base: '4px', md: '0' },
        })}
      >
        {e.company}
      </div>
      <div className={css({ fontSize: { base: 'sm', md: 'base' } })}>{e.role}</div>
      {e.description ? (
        <p
          className={css({
            gridColumn: { md: '2 / -1' },
            fontSize: 'sm',
            color: 'textMuted',
            maxWidth: '60ch',
            marginTop: '8px',
          })}
        >
          {e.description}
        </p>
      ) : null}
    </li>
  )
}

export function RosterTable() {
  return (
    <section>
      <h2 className={sectionHead}>Career</h2>
      <div className={headRow}>
        <span>Years</span>
        <span>Team</span>
        <span>Role</span>
      </div>
      <ol className={css({ paddingLeft: '0' })}>
        {timeline.map((e) => (
          <RosterRow key={`${e.year}-${e.company}-${e.role}`} e={e} />
        ))}
      </ol>
    </section>
  )
}
