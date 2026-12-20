import { css } from '../../../styled-system/css'
import type { timeline } from '../../content/timeline'

type Entry = (typeof timeline)[number]

export function TimelineRow({ entry }: { entry: Entry }) {
  return (
    <div
      className={css({
        display: 'grid',
        gridTemplateColumns: { base: '1fr', md: '280px 1fr' },
        columnGap: '32px',
        rowGap: '8px',
        paddingBlock: '20px',
        borderTop: '1px solid',
        borderTopColor: 'border',
        alignItems: 'baseline',
      })}
    >
      <div
        className={css({
          fontFamily: 'display',
          fontWeight: 'light',
          fontSize: { base: '22px', md: '30px' },
          lineHeight: '1.1',
          fontVariantNumeric: 'tabular-nums',
          color: 'text',
        })}
      >
        {entry.year}
      </div>
      <div className={css({ minWidth: '0' })}>
        <div
          className={css({ fontSize: '16px', lineHeight: '1.4', fontWeight: '600', color: 'text' })}
        >
          {entry.role}
        </div>
        <div className={css({ fontSize: '16px', lineHeight: '1.4', color: 'textMuted' })}>
          {entry.company}
        </div>
        {entry.description ? (
          <p
            className={css({
              marginTop: '8px',
              fontSize: '16px',
              lineHeight: '1.55',
              maxWidth: '52ch',
              color: 'textMuted',
            })}
          >
            {entry.description}
          </p>
        ) : null}
      </div>
    </div>
  )
}
