import type { CSSProperties } from 'react'
import { css } from '../../../styled-system/css'
import { timeline } from '../../content/timeline'

export function CareerLedger() {
  return (
    <section
      className={css({
        bg: 'field',
        color: 'fieldInk',
        paddingTop: { base: '48px', lg: '96px' },
        paddingBottom: { base: '48px', lg: '96px' },
        paddingInline: { base: '24px', lg: '6vw' },
        '@supports (animation-timeline: view())': {
          animationName: 'rise',
          animationTimeline: 'view()',
          animationRange: 'entry 0% entry 40%',
          animationFillMode: 'both',
        },
      })}
    >
      <h2
        className={css({
          fontSize: '13px',
          letterSpacing: 'widest',
          textTransform: 'uppercase',
          color: 'fieldInkMuted',
          fontWeight: 'bold',
          marginBottom: '16px',
        })}
      >
        Career register
      </h2>
      <div
        className={css({
          borderTopWidth: '1px',
          borderTopStyle: 'solid',
          borderTopColor: 'fieldBorder',
        })}
      >
        {timeline.map((entry, index) => (
          <div
            key={`${entry.year}-${entry.company}`}
            style={
              {
                '--pad': `${Math.max(8, 24 - index * 1.5)}px`,
                '--fs': `${Math.max(17, 26 - index)}px`,
              } as CSSProperties
            }
            className={css({
              display: 'grid',
              gridTemplateColumns: { base: '1fr', lg: '160px 1fr' },
              columnGap: '32px',
              rowGap: '6px',
              borderBottomWidth: '1px',
              borderBottomStyle: 'solid',
              borderBottomColor: 'fieldBorder',
              paddingBlock: 'var(--pad)',
              alignItems: 'baseline',
            })}
          >
            <span
              className={css({
                fontSize: '14px',
                color: 'fieldInkMuted',
                fontVariantNumeric: 'tabular-nums',
                letterSpacing: '0.02em',
              })}
            >
              {entry.year}
            </span>
            <div>
              <div
                className={css({
                  fontFamily: 'display',
                  fontSize: { base: '16px', lg: 'var(--fs)' },
                  lineHeight: '1.2',
                  color: 'fieldInk',
                })}
              >
                {[entry.role, entry.company].filter(Boolean).join(', ')}
              </div>
              {entry.description ? (
                <p
                  className={css({
                    marginTop: '8px',
                    fontSize: '15px',
                    lineHeight: '1.55',
                    color: 'fieldInkMuted',
                    maxWidth: '60ch',
                  })}
                >
                  {entry.description}
                </p>
              ) : null}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
