import type { timeline } from '../../content/timeline'
import { css } from '../../../styled-system/css'

type Entry = (typeof timeline)[number]

export function TimelineRow({ entry }: { entry: Entry }) {
  const heading = [entry.role, entry.company].filter((part) => part !== '').join(', ')
  return (
    <li
      className={css({
        display: 'grid',
        gridTemplateColumns: { base: '1fr', lg: '160px 1fr' },
        columnGap: '6',
        rowGap: '1',
        paddingBlock: '5',
        borderBottomWidth: '1px',
        borderBottomStyle: 'solid',
        borderBottomColor: 'border',
      })}
    >
      <span
        className={css({
          fontFamily: 'display',
          fontSize: { base: 'base', lg: 'lg' },
          color: 'textMuted',
        })}
      >
        {entry.year}
      </span>
      <div className={css({ display: 'flex', flexDirection: 'column', gap: '2' })}>
        <p
          className={css({
            textStyle: { base: 'base', lg: 'lede' },
            color: 'text',
            maxWidth: '60ch',
          })}
        >
          {heading}
        </p>
        {entry.description ? (
          <p className={css({ textStyle: 'sm', color: 'textMuted', maxWidth: '60ch' })}>
            {entry.description}
          </p>
        ) : null}
      </div>
    </li>
  )
}
