import { css } from '../../../styled-system/css'
import { capabilities, education } from '../../content/timeline'
import { RevealSection } from './RevealSection'
import { SectionHead } from './SectionHead'

const schooling = [education.school, education.degree, education.concentration, education.years]
  .filter(Boolean)
  .join(', ')

export function CapabilitiesSection() {
  return (
    <RevealSection tone="plain" label="Capabilities">
      <SectionHead title="Capabilities" sub="Practice" />
      <ul
        className={css({
          listStyle: 'none',
          margin: '0',
          padding: '0',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '8px',
        })}
      >
        {capabilities.map((c) => (
          <li
            key={c}
            className={css({
              border: '1px solid',
              borderColor: 'borderStrong',
              borderRadius: 'sm',
              paddingBlock: '6px',
              paddingInline: '12px',
              fontSize: 'sm',
              color: 'text',
            })}
          >
            {c}
          </li>
        ))}
      </ul>
      <div
        className={css({
          display: 'grid',
          gridTemplateColumns: { base: '1fr', lg: '160px minmax(0, 1fr)' },
          columnGap: '24px',
          rowGap: '4px',
          marginTop: '8',
          paddingBlock: '14px',
          borderTop: '1px solid',
          borderTopColor: 'surface',
          borderBottom: '1px solid',
          borderBottomColor: 'surface',
        })}
      >
        {/* accent sits under 4.5:1 on bg at this size; accentAlt clears it */}
        <span className={css({ fontFamily: 'display', fontSize: 'sm', color: 'accentAlt' })}>
          Education
        </span>
        <div className={css({ fontSize: 'base', color: 'text' })}>{schooling}</div>
      </div>
    </RevealSection>
  )
}
