import { css } from '../../../styled-system/css'
import { capabilities, education } from '../../content/timeline'
import { Reveal } from './Reveal'
import { SectionLabel } from './SectionLabel'

export function AboutCapabilities() {
  const lines = [education.degree, education.concentration, education.years].filter(Boolean)
  return (
    <Reveal label="Capabilities and education">
      <SectionLabel>Capabilities</SectionLabel>
      <div className={css({ display: 'flex', flexWrap: 'wrap', gap: '8px' })}>
        {capabilities.map((c) => (
          <span
            key={c}
            className={css({
              fontFamily: 'display',
              fontSize: 'sm',
              fontVariant: 'small-caps',
              letterSpacing: 'wide',
              color: 'text',
              borderWidth: '1px',
              borderStyle: 'solid',
              borderColor: 'borderStrong',
              paddingBlock: '6px',
              paddingInline: '12px',
            })}
          >
            {c}
          </span>
        ))}
      </div>
      <div className={css({ marginTop: '48px' })}>
        <SectionLabel>Education</SectionLabel>
        <div
          className={css({
            borderWidth: '1px',
            borderStyle: 'solid',
            borderColor: 'borderStrong',
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '6px',
            maxWidth: '640px',
          })}
        >
          <div
            className={css({
              fontFamily: 'display',
              fontWeight: 'bold',
              fontSize: 'lg',
              color: 'text',
            })}
          >
            {education.school}
          </div>
          {lines.map((l) => (
            <div
              key={l}
              className={css({ fontFamily: 'body', fontSize: 'base', color: 'textMuted' })}
            >
              {l}
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  )
}
