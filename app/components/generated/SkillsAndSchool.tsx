import { css } from '../../../styled-system/css'
import { capabilities, education } from '../../content/timeline'
import { Readings } from './Readings'
import { SectionHead } from './SectionHead'

const school = [
  { label: 'School', value: education.school },
  { label: 'Degree', value: education.degree },
  { label: 'Concentration', value: education.concentration },
  { label: 'Years', value: education.years },
]

function Capabilities() {
  return (
    <div>
      <SectionHead title="Capabilities" />
      <ul
        className={css({
          listStyle: 'none',
          marginTop: '20px',
          paddingLeft: '0',
          display: 'grid',
          gridTemplateColumns: { base: 'minmax(0, 1fr)', xl: 'repeat(2, minmax(0, 1fr))' },
          columnGap: '48px',
        })}
      >
        {capabilities.map((capability) => (
          <li
            key={capability}
            className={css({
              borderTop: '1px solid',
              borderTopColor: 'border',
              paddingBlock: { base: '9px', xl: '12px' },
              fontWeight: '600',
              fontSize: { base: '14px', xl: '16px' },
            })}
          >
            {capability}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function SkillsAndSchool() {
  return (
    <section
      className={css({
        boxSizing: 'border-box',
        width: '100%',
        maxWidth: '1600px',
        marginInline: 'auto',
        paddingInline: { base: '16px', md: '32px', xl: '48px' },
        paddingBottom: { base: '64px', md: '96px', xl: '128px' },
        display: 'grid',
        gridTemplateColumns: {
          base: 'minmax(0, 1fr)',
          md: 'minmax(0, 1fr) 280px',
          xl: 'minmax(0, 1fr) 400px',
        },
        columnGap: { md: '56px', xl: '96px' },
        rowGap: '56px',
      })}
    >
      <Capabilities />
      <div>
        <SectionHead title="Education" />
        <div className={css({ marginTop: '20px' })}>
          <Readings rows={school} />
        </div>
      </div>
    </section>
  )
}
