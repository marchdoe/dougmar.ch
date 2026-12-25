import { css } from '../../../styled-system/css'
import { personal } from '../../content/about'
import { capabilities, education } from '../../content/timeline'
import { FactRows } from './FactRows'
import { GiftTag } from './GiftTag'

const tags = css({
  display: 'grid',
  gridTemplateColumns: {
    base: 'minmax(0, 1fr)',
    md: 'repeat(2, minmax(0, 1fr))',
    xl: 'repeat(3, minmax(0, 1fr))',
  },
  gap: { base: '12px', md: '14px', xl: '16px' },
  paddingInline: 'var(--rail)',
  paddingTop: { base: '64px', xl: '104px' },
  paddingBottom: { base: '72px', xl: '104px' },
  '& > :first-child': { gridColumn: { md: '1 / -1', xl: 'auto' } },
})

const heading = css({
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: { base: '20px', xl: '26px' },
  lineHeight: '1.2',
  letterSpacing: '-0.03em',
  marginBottom: '14px',
})

const list = css({
  listStyle: 'none',
  margin: '0px',
  padding: '0px',
  '& > li': {
    paddingBlock: '8px',
    borderBottomWidth: '1px',
    borderBottomStyle: 'solid',
    borderBottomColor: 'fieldBorder',
    fontSize: { base: '16px', xl: '18px' },
    lineHeight: '1.4',
    fontWeight: '600',
  },
})

const schooling = [
  { label: 'School', value: education.school },
  { label: 'Degree', value: education.degree },
  { label: 'Focus', value: education.concentration },
  { label: 'Years', value: education.years },
].filter((fact) => fact.value !== '')

const offHours = [
  { label: 'Sport', value: personal.sport },
  { label: 'Teams', value: personal.teams.join(', ') },
  { label: 'Focus now', value: personal.currentFocus },
]

export function AboutTags() {
  return (
    <section className={tags}>
      <GiftTag>
        <h2 className={heading}>Capabilities</h2>
        <ul className={list}>
          {capabilities.map((capability) => (
            <li key={capability}>{capability}</li>
          ))}
        </ul>
      </GiftTag>
      <GiftTag>
        <h2 className={heading}>Education</h2>
        <FactRows rows={schooling} />
      </GiftTag>
      <GiftTag>
        <h2 className={heading}>Personal</h2>
        <FactRows rows={offHours} />
      </GiftTag>
    </section>
  )
}
