import { css } from '../../../styled-system/css'
import { timeline } from '../../content/timeline'

export function AboutTimeline() {
  return (
    <div
      className={css({
        bg: 'field',
        color: 'fieldInk',
        paddingTop: '40px',
        paddingBottom: '44px',
        paddingInline: 'clamp(24px, 6vw, 112px)',
      })}
    >
      <div
        className={css({
          textStyle: '2xs',
          letterSpacing: '0.16em',
          textTransform: 'uppercase',
          color: 'fieldInkMuted',
          fontWeight: 'semibold',
          paddingBottom: '14px',
          borderBottomWidth: '1px',
          borderBottomStyle: 'solid',
          borderBottomColor: 'fieldBorder',
        })}
      >
        Timeline
      </div>
      {timeline.map((entry) => (
        <div
          key={`${entry.year}${entry.role}${entry.company}`}
          className={css({
            display: 'grid',
            gridTemplateColumns: { base: '1fr', lg: '140px minmax(0, 1fr)' },
            columnGap: '24px',
            rowGap: '4px',
            paddingBlock: '14px',
            borderBottomWidth: '1px',
            borderBottomStyle: 'solid',
            borderBottomColor: 'fieldBorder',
          })}
        >
          <div
            className={css({
              fontFamily: 'display',
              fontStyle: 'italic',
              textStyle: 'sm',
              color: 'fieldInkMuted',
            })}
          >
            {entry.year}
          </div>
          <div>
            <div className={css({ textStyle: 'sm', fontWeight: 'bold', color: 'fieldInk' })}>
              {entry.role}
            </div>
            <div className={css({ textStyle: 'sm', color: 'fieldInk' })}>{entry.company}</div>
            {entry.description ? (
              <p
                className={css({
                  textStyle: 'sm',
                  color: 'fieldInkMuted',
                  marginTop: '6px',
                  maxWidth: '50ch',
                })}
              >
                {entry.description}
              </p>
            ) : null}
          </div>
        </div>
      ))}
    </div>
  )
}
