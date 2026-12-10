import { css } from '../../../styled-system/css'
import { education } from '../../content/timeline'
import { SectionLabel } from './SectionLabel'

const detail = [education.degree, education.concentration, education.years]
  .filter(Boolean)
  .join(', ')

const rowClass = css({
  borderTopWidth: '1px',
  borderTopStyle: 'solid',
  borderTopColor: 'border',
  paddingBlock: '16px',
})

export function EducationBlock() {
  return (
    <section>
      <SectionLabel>Education</SectionLabel>
      <div className={rowClass}>
        <div
          className={css({
            fontSize: { base: 'base', lg: 'lede' },
            fontWeight: 'bold',
            color: 'text',
          })}
        >
          {education.school}
        </div>
      </div>
      <div className={rowClass}>
        <div className={css({ fontSize: '15px', color: 'textMuted' })}>{detail}</div>
      </div>
    </section>
  )
}
