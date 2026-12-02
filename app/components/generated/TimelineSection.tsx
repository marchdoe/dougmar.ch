import { css, cx } from '../../../styled-system/css'
import { timeline } from '../../content/timeline'
import { reveal } from './reveal'
import { TimelineRow } from './TimelineRow'

export function TimelineSection() {
  return (
    <section
      className={cx(
        reveal,
        css({
          bg: 'bg',
          paddingBlock: 'clamp(56px, 9vw, 120px)',
          paddingInline: 'clamp(24px, 6vw, 112px)',
          borderTopWidth: '1px',
          borderTopStyle: 'solid',
          borderTopColor: 'border',
        })
      )}
    >
      <h2
        className={css({
          textStyle: 'md',
          letterSpacing: '0.04em',
          color: 'textFaint',
          marginBottom: 'clamp(28px, 4vw, 44px)',
        })}
      >
        Work history
      </h2>
      <ol
        className={css({
          listStyle: 'none',
          margin: '0',
          padding: '0',
          borderTopWidth: '1px',
          borderTopStyle: 'solid',
          borderTopColor: 'borderStrong',
        })}
      >
        {timeline.map((entry) => (
          <TimelineRow key={`${entry.year}-${entry.role}-${entry.company}`} entry={entry} />
        ))}
      </ol>
    </section>
  )
}
