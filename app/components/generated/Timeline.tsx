import { css } from '../../../styled-system/css'
import { timeline } from '../../content/timeline'
import { Head } from './Head'

const list = css({
  listStyle: 'none',
  margin: '0',
  padding: '0',
  borderTop: '3px solid',
  borderTopColor: 'borderStrong',
})

const row = css({
  display: 'grid',
  gridTemplateColumns: { base: 'minmax(0, 1fr)', sm: '150px minmax(0, 1fr)' },
  alignItems: 'baseline',
  columnGap: '16px',
  rowGap: '2px',
  paddingBlock: '14px',
  borderBottom: '1px solid',
  borderBottomColor: 'border',
})

const year = css({
  fontSize: '16px',
  fontWeight: '500',
  color: 'textMuted',
  fontVariantNumeric: 'lining-nums',
})

const role = css({
  display: 'block',
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: { base: '18px', sm: '26px' },
  lineHeight: '1.15',
})

const company = css({ display: 'block', marginTop: '2px', fontSize: '17px', color: 'textMuted' })

const description = css({
  marginTop: '8px',
  marginBottom: '0',
  fontSize: '17px',
  lineHeight: '1.55',
  maxWidth: '50ch',
})

export function Timeline() {
  return (
    <section>
      <Head>Experience</Head>
      <ol className={list}>
        {timeline.map((entry) => (
          <li key={`${entry.year}-${entry.company}-${entry.role}`} className={row}>
            <span className={year}>{entry.year}</span>
            <div>
              <b className={role}>{entry.role}</b>
              <span className={company}>{entry.company}</span>
              {entry.description ? <p className={description}>{entry.description}</p> : null}
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
