import { css } from '../../../styled-system/css'
import { personal } from '../../content/about'
import { RevealSection } from './RevealSection'
import { SectionHead } from './SectionHead'

export function PersonalSection() {
  const items = [
    { label: 'Holes in one', value: String(personal.holesInOne) },
    { label: 'Sport', value: personal.sport },
    { label: 'Teams', value: personal.teams.join(' · ') },
    { label: 'Current focus', value: personal.currentFocus },
  ].filter((item) => item.value)
  return (
    <RevealSection>
      <div
        className={css({
          paddingTop: { base: '48px', lg: '64px' },
          paddingBottom: { base: '56px', lg: '72px' },
          paddingInline: { base: '5vw', lg: '6vw' },
        })}
      >
        <SectionHead>Off the clock</SectionHead>
        <div
          className={css({
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '12px',
          })}
        >
          {items.map((item) => (
            <div
              key={item.label}
              className={css({
                borderWidth: '1px',
                borderStyle: 'solid',
                borderColor: 'border',
                borderTopWidth: '2px',
                borderTopColor: 'accent',
                borderRadius: 'sm',
                paddingBlock: '12px',
                paddingInline: '14px',
              })}
            >
              <span
                className={css({
                  display: 'block',
                  marginBottom: '6px',
                  fontSize: 'xs',
                  fontVariant: 'small-caps',
                  textTransform: 'lowercase',
                  letterSpacing: 'wide',
                  color: 'textMuted',
                })}
              >
                {item.label}
              </span>
              <span
                className={css({
                  display: 'block',
                  fontFamily: 'display',
                  fontWeight: 'bold',
                  fontSize: 'lg',
                  lineHeight: 'snug',
                  color: 'text',
                })}
              >
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </RevealSection>
  )
}
