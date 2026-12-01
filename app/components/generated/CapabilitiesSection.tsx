import { css } from '../../../styled-system/css'
import { capabilities, education } from '../../content/timeline'
import { RevealSection } from './RevealSection'
import { SectionHead } from './SectionHead'

export function CapabilitiesSection() {
  const eduMeta = [education.degree, education.concentration, education.years]
    .filter(Boolean)
    .join(' · ')
  return (
    <RevealSection>
      <div
        className={css({
          paddingTop: { base: '48px', lg: '64px' },
          paddingInline: { base: '5vw', lg: '6vw' },
        })}
      >
        <SectionHead>Capabilities</SectionHead>
        <ul
          className={css({
            display: 'flex',
            flexWrap: 'wrap',
            gap: '8px',
            listStyle: 'none',
            margin: '0',
            padding: '0',
          })}
        >
          {capabilities.map((cap) => (
            <li
              key={cap}
              className={css({
                fontSize: 'sm',
                fontVariant: 'small-caps',
                textTransform: 'lowercase',
                letterSpacing: 'wide',
                color: 'text',
                borderWidth: '1px',
                borderStyle: 'solid',
                borderColor: 'border',
                borderRadius: 'sm',
                paddingBlock: '8px',
                paddingInline: '12px',
              })}
            >
              {cap}
            </li>
          ))}
        </ul>
        <div className={css({ marginTop: '48px' })}>
          <SectionHead>Education</SectionHead>
          <div
            className={css({
              display: 'flex',
              flexDirection: 'column',
              gap: '4px',
              paddingBlock: '18px',
              borderTopWidth: '1px',
              borderTopStyle: 'solid',
              borderTopColor: 'border',
            })}
          >
            <span
              className={css({
                fontFamily: 'display',
                fontWeight: 'bold',
                fontSize: { base: 'lg', lg: '40px' },
                lineHeight: 'snug',
              })}
            >
              {education.school}
            </span>
            <span
              className={css({
                fontSize: 'sm',
                fontVariant: 'small-caps',
                letterSpacing: 'wide',
                color: 'textMuted',
              })}
            >
              {eduMeta}
            </span>
          </div>
        </div>
      </div>
    </RevealSection>
  )
}
