import { css } from '../../../styled-system/css'
import { timeline } from '../../content/timeline'

const section = css({
  paddingInline: 'var(--rail)',
  paddingTop: { base: '64px', xl: '104px' },
})

const heading = css({
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: { base: '28px', md: '36px', xl: '48px' },
  lineHeight: '1.1',
  letterSpacing: '-0.03em',
  marginBottom: { base: '20px', xl: '28px' },
})

const stack = css({
  display: 'grid',
  gap: '12px',
  listStyle: 'none',
  margin: '0px',
  padding: '0px',
  '& > li:nth-child(even) [data-company]': { bg: 'bgAlt' },
})

const job = css({
  display: 'grid',
  gridTemplateColumns: {
    base: 'minmax(0, 1fr)',
    md: '220px minmax(0, 1fr) minmax(0, 1fr)',
    xl: '260px minmax(0, 5fr) minmax(0, 6fr)',
  },
  bg: 'field',
  color: 'fieldInk',
})

const cell = css({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  minHeight: { md: '88px', xl: '104px' },
  paddingInline: { base: '16px', md: '20px', xl: '28px' },
  paddingBlock: { base: '12px', md: '18px' },
})

const year = css({
  fontFamily: 'display',
  fontWeight: '600',
  fontSize: { base: '16px', xl: '18px' },
  lineHeight: '1.3',
  letterSpacing: '-0.015em',
})

const company = css({
  height: '100%',
  bg: 'accent',
  color: 'accentText',
})

const companyName = css({
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: { base: '16px', md: '18px', xl: '22px' },
  lineHeight: '1.25',
  letterSpacing: '-0.02em',
})

const role = css({ fontSize: { base: '16px', xl: '18px' }, lineHeight: '1.4', fontWeight: '600' })

const detail = css({ marginTop: '6px', maxWidth: '48ch', fontSize: '16px', lineHeight: '1.5' })

export function JobStack() {
  return (
    <section className={section}>
      <h2 className={heading}>Experience</h2>
      <ol className={stack}>
        {timeline.map((entry) => (
          <li key={`${entry.year}-${entry.company}-${entry.role}`} className={job}>
            <div className={cell}>
              <span className={year}>{entry.year}</span>
            </div>
            <div data-company className={company}>
              <div className={cell}>
                <h3 className={companyName}>{entry.company}</h3>
              </div>
            </div>
            <div className={cell}>
              <p className={role}>{entry.role}</p>
              {entry.description ? <p className={detail}>{entry.description}</p> : null}
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
