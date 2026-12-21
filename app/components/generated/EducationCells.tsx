import { css } from '../../../styled-system/css'
import { education } from '../../content/timeline'

const grid = css({
  display: 'grid',
  gridTemplateColumns: {
    base: 'minmax(0, 1fr)',
    md: 'repeat(2, minmax(0, 1fr))',
    xl: 'repeat(4, minmax(0, 1fr))',
  },
  rowGap: '16px',
  columnGap: '24px',
})

const term = css({
  fontSize: '12px',
  fontWeight: '600',
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  color: 'textFaint',
})
const value = css({ fontSize: '17px', lineHeight: '1.4', color: 'text', marginTop: '4px' })

export function EducationCells() {
  const cells: [string, string][] = [
    ['School', education.school],
    ['Degree', education.degree],
    ['Concentration', education.concentration],
    ['Years', education.years],
  ]
  return (
    <dl className={grid}>
      {cells
        .filter(([, v]) => v !== '')
        .map(([k, v]) => (
          <div key={k}>
            <dt className={term}>{k}</dt>
            <dd className={value}>{v}</dd>
          </div>
        ))}
    </dl>
  )
}
