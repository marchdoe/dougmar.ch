import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'
import { timeline } from '../../content/timeline'
import { Statement } from './Floor'

const col = css({ display: 'flex', flexDirection: 'column', gap: '40px', minWidth: '0' })

const head = css({
  fontFamily: 'body',
  fontSize: '13px',
  fontWeight: 'bold',
  letterSpacing: 'wider',
  textTransform: 'uppercase',
  color: 'textFaint',
  lineHeight: '1.2',
  paddingBottom: '12px',
  borderBottom: '2px solid',
  borderBottomColor: 'border',
})

const list = css({
  listStyle: 'none',
  display: 'flex',
  flexDirection: 'column',
  gap: '20px',
  marginTop: '16px',
})

const label = css({
  display: 'flex',
  flexWrap: 'wrap',
  columnGap: '12px',
  fontSize: '13px',
  fontWeight: 'bold',
  letterSpacing: 'wide',
  textTransform: 'uppercase',
  color: 'textFaint',
})

const firm = css({
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: '20px',
  color: 'text',
  marginTop: '4px',
})

const desc = css({
  fontSize: '16px',
  lineHeight: '1.6',
  maxWidth: '46ch',
  color: 'textMuted',
  marginTop: '6px',
})

export function AboutIntro() {
  const notes = timeline.filter((entry) => entry.description !== '')
  return (
    <div className={col}>
      <Statement text={identity.statement} />
      {notes.length > 0 && (
        <section>
          <h2 className={head}>Notes</h2>
          <ul className={list}>
            {notes.map((entry) => (
              <li key={`${entry.year}-${entry.company}`}>
                <div className={label}>
                  <span>{entry.year}</span>
                  <span>{entry.role}</span>
                </div>
                <div className={firm}>{entry.company}</div>
                <p className={desc}>{entry.description}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
