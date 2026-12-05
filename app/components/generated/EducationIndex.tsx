import { css } from '../../../styled-system/css'
import { education } from '../../content/timeline'
import { Reveal } from './Reveal'
import { SectionLabel } from './SectionLabel'

export function EducationIndex() {
  const rows = [
    { label: 'School', value: education.school },
    { label: 'Degree', value: education.degree },
    { label: 'Concentration', value: education.concentration },
    { label: 'Years', value: education.years },
  ].filter((row) => row.value !== '')
  return (
    <Reveal label="Education">
      <div
        className={css({
          paddingTop: { base: '48px', md: '64px' },
          paddingInline: { base: '24px', md: '5vw' },
        })}
      >
        <SectionLabel>Education</SectionLabel>
        {rows.map((row) => (
          <div
            key={row.label}
            className={css({
              display: 'grid',
              gridTemplateColumns: { base: '1fr', md: '140px 1fr' },
              columnGap: '24px',
              rowGap: '4px',
              paddingBlock: '14px',
              borderTopWidth: '1px',
              borderTopStyle: 'solid',
              borderTopColor: 'border',
              _last: {
                borderBottomWidth: '1px',
                borderBottomStyle: 'solid',
                borderBottomColor: 'border',
              },
            })}
          >
            <span
              className={css({
                fontSize: '12px',
                fontWeight: 'bold',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'textFaint',
              })}
            >
              {row.label}
            </span>
            <span
              className={css({
                fontFamily: 'display',
                fontWeight: 'bold',
                fontSize: { base: 'base', md: 'lg' },
                textTransform: 'uppercase',
                letterSpacing: '0.01em',
              })}
            >
              {row.value}
            </span>
          </div>
        ))}
      </div>
    </Reveal>
  )
}
