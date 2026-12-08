import { css } from '../../../styled-system/css'
import { timeline } from '../../content/timeline'

function joinParts(parts: string[]): string {
  return parts.filter((p) => p !== '').join(', ')
}

export function AboutTimeline() {
  return (
    <div className={css({ minWidth: '0' })}>
      <h2
        className={css({
          fontWeight: 'bold',
          textTransform: 'uppercase',
          textStyle: 'xs',
          letterSpacing: 'widest',
          color: 'textMuted',
          paddingBottom: '3',
          borderBottomWidth: '1px',
          borderBottomStyle: 'solid',
          borderBottomColor: 'borderStrong',
        })}
      >
        Experience
      </h2>
      {timeline.map((t) => (
        <div
          key={`${t.year}-${t.company}-${t.role}`}
          className={css({
            display: { base: 'block', md: 'grid' },
            gridTemplateColumns: { md: '140px minmax(0, 1fr)' },
            columnGap: '5',
            paddingBlock: '4',
            borderBottomWidth: '1px',
            borderBottomStyle: 'solid',
            borderBottomColor: 'border',
          })}
        >
          <span
            className={css({
              display: 'block',
              textStyle: 'sm',
              fontWeight: 'bold',
              fontVariantNumeric: 'tabular-nums',
              color: 'textMuted',
              marginBottom: { base: '1', md: '0' },
            })}
          >
            {t.year}
          </span>
          <div className={css({ minWidth: '0' })}>
            <div
              className={css({
                fontFamily: 'display',
                fontWeight: 'bold',
                textStyle: { base: 'base', md: 'lg' },
                color: 'text',
              })}
            >
              {joinParts([t.role, t.company])}
            </div>
            {t.description !== '' && (
              <p
                className={css({
                  textStyle: 'sm',
                  color: 'textMuted',
                  marginTop: '2',
                  maxWidth: '60ch',
                })}
              >
                {t.description}
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}
