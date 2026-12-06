import { css } from '../../../styled-system/css'
import { timeline } from '../../content/timeline'
import { Reveal } from './Reveal'
import { SectionLabel } from './SectionLabel'

const row = css({
  display: 'grid',
  gridTemplateColumns: { base: '1fr', md: '160px 1fr' },
  gap: { base: '6px', md: '24px' },
  paddingBlock: '20px',
  borderBottomWidth: '1px',
  borderBottomStyle: 'solid',
  borderBottomColor: 'border',
})

export function AboutTimeline() {
  return (
    <Reveal label="Experience">
      <SectionLabel>Experience</SectionLabel>
      <div
        className={css({
          borderTopWidth: '1px',
          borderTopStyle: 'solid',
          borderTopColor: 'borderStrong',
        })}
      >
        {timeline.map((e) => (
          <div key={`${e.year}-${e.company}-${e.role}`} className={row}>
            <div
              className={css({
                fontFamily: 'display',
                fontSize: 'sm',
                fontVariantNumeric: 'tabular-nums',
                color: 'accentAlt',
                minWidth: { md: '160px' },
              })}
            >
              {e.year}
            </div>
            <div
              className={css({
                display: 'flex',
                flexDirection: 'column',
                gap: '4px',
                minWidth: '0',
              })}
            >
              <div
                className={css({
                  fontFamily: 'display',
                  fontWeight: 'bold',
                  fontSize: { base: 'base', md: 'lg' },
                  color: 'text',
                })}
              >
                {e.role}
              </div>
              <div
                className={css({
                  fontFamily: 'body',
                  fontSize: { base: 'sm', md: 'base' },
                  color: 'textMuted',
                })}
              >
                {e.company}
              </div>
              {e.description ? (
                <p
                  className={css({
                    fontFamily: 'body',
                    fontSize: 'base',
                    lineHeight: '1.6',
                    color: 'text',
                    maxWidth: '58ch',
                    marginTop: '8px',
                  })}
                >
                  {e.description}
                </p>
              ) : null}
            </div>
          </div>
        ))}
      </div>
    </Reveal>
  )
}
