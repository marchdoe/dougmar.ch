import { css } from '../../../styled-system/css'
import { personal } from '../../content/about'
import { capabilities, education } from '../../content/timeline'
import { SectionHead } from './SectionHead'
import { SpecList } from './SpecList'

const facts = [
  { label: 'School', value: education.school },
  { label: 'Degree', value: education.degree },
  { label: 'Concentration', value: education.concentration },
  { label: 'Years', value: education.years },
  { label: 'Holes in one', value: String(personal.holesInOne) },
  { label: 'Sport', value: personal.sport },
  { label: 'Teams', value: personal.teams.join(', ') },
  { label: 'Focus', value: personal.currentFocus },
].filter((r) => r.value !== '')

export function AboutFacts() {
  return (
    <section
      className={css({
        marginTop: { base: '56px', xl: '72px' },
        display: 'grid',
        gridTemplateColumns: { base: '1fr', xl: 'repeat(12, minmax(0, 1fr))' },
        gap: { base: '56px', xl: '24px' },
        alignItems: 'start',
      })}
    >
      <div className={css({ gridColumn: { xl: '1 / span 7' } })}>
        <SectionHead id="cap-h" title="Capabilities" note={`${capabilities.length} listed`} />
        <ul
          className={css({
            listStyle: 'none',
            margin: '0px',
            padding: '0px',
            display: 'grid',
            gridTemplateColumns: { base: '1fr', sm: '1fr 1fr' },
            columnGap: '24px',
          })}
        >
          {capabilities.map((c) => (
            <li
              key={c}
              className={css({
                paddingBlock: '9px',
                borderBottom: '1px solid',
                borderBottomColor: 'border',
                fontSize: '15px',
              })}
            >
              {c}
            </li>
          ))}
        </ul>
      </div>
      <div className={css({ gridColumn: { xl: '9 / span 4' } })}>
        <div className={css({ marginBottom: '3' })}>
          <SectionHead id="facts-h" title="Facts" />
        </div>
        <SpecList rows={facts} />
      </div>
    </section>
  )
}
