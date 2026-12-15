import { css } from '../../../styled-system/css'
import { personal } from '../../content/about'
import { SectionHead } from './SectionHead'

const section = css({
  paddingTop: { base: '28px', md: '32px' },
  paddingBottom: { base: '56px', md: '80px' },
  paddingInline: { base: '20px', md: '48px', xl: 'calc(4.3 * var(--ft))' },
})

const grid = css({
  marginTop: '24px',
  display: 'grid',
  gridTemplateColumns: {
    base: 'minmax(0, 1fr)',
    md: 'minmax(0, 1fr) minmax(0, 1fr)',
    xl: 'repeat(4, minmax(0, 1fr))',
  },
  columnGap: '48px',
  rowGap: '36px',
})

const label = css({
  fontSize: '15px',
  lineHeight: '1.3',
  fontWeight: '600',
  color: 'textMuted',
  marginBottom: '8px',
})

const count = css({
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: '5xl',
  lineHeight: '0.84',
  color: 'accentAlt',
})

const value = css({
  fontFamily: 'display',
  fontWeight: '600',
  fontSize: '24px',
  lineHeight: '1.3',
})

const focus = css({ fontSize: '18px', lineHeight: '1.5', maxWidth: '46ch' })

export function PersonalFacts() {
  return (
    <section className={section}>
      <SectionHead>Off the clock</SectionHead>
      <dl className={grid}>
        <div>
          <dt className={label}>Holes in one</dt>
          <dd className={count}>{personal.holesInOne}</dd>
        </div>
        <div>
          <dt className={label}>Sport</dt>
          <dd className={value}>{personal.sport}</dd>
        </div>
        <div>
          <dt className={label}>Teams</dt>
          {personal.teams.map((team) => (
            <dd key={team} className={value}>
              {team}
            </dd>
          ))}
        </div>
        <div>
          <dt className={label}>Current focus</dt>
          <dd className={focus}>{personal.currentFocus}</dd>
        </div>
      </dl>
    </section>
  )
}
