import { css } from '../../../styled-system/css'
import { personal } from '../../content/about'
import { education } from '../../content/timeline'
import { SectionHead } from './SectionHead'

const FACTS = [
  {
    label: 'Education',
    value: [education.school, education.degree, education.concentration, education.years]
      .filter(Boolean)
      .join(', '),
  },
  { label: 'Holes in one', value: String(personal.holesInOne) },
  { label: 'Sport', value: personal.sport },
  { label: 'Teams', value: personal.teams.join(', ') },
  { label: 'Current focus', value: personal.currentFocus },
]

export function FactsList() {
  return (
    <section className={css({ marginTop: '64px' })}>
      <SectionHead>Education and off the course</SectionHead>
      <ul className={css({ listStyle: 'none' })}>
        {FACTS.filter((f) => f.value).map((f) => (
          <li
            key={f.label}
            className={css({
              display: 'grid',
              gridTemplateColumns: { base: 'minmax(0, 1fr)', md: '160px minmax(0, 1fr)' },
              columnGap: '24px',
              rowGap: '4px',
              paddingBlock: '14px',
              borderBottom: '1px solid',
              borderBottomColor: 'border',
              fontSize: '16px',
            })}
          >
            <span
              className={css({
                fontSize: '13px',
                fontWeight: 'semibold',
                letterSpacing: '0.09em',
                textTransform: 'uppercase',
                color: 'textMuted',
              })}
            >
              {f.label}
            </span>
            <span className={css({ maxWidth: '58ch', color: 'text' })}>{f.value}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
