import { css } from '../../../styled-system/css'
import type { timeline } from '../../content/timeline'

type Entry = (typeof timeline)[number]

export function TimelineRow({ entry }: { entry: Entry }) {
  const who = [entry.role, entry.company].filter(Boolean).join(', ')
  return (
    <li
      className={css({
        display: 'flex',
        alignItems: 'flex-start',
        gap: '16px',
        paddingBlock: '14px',
        borderBottom: '1px solid',
        borderBottomColor: 'border',
      })}
    >
      <div
        className={css({
          flex: '1',
          minWidth: '0px',
          display: 'grid',
          gridTemplateColumns: { base: '1fr', md: '160px minmax(0, 1fr)' },
          columnGap: '24px',
          rowGap: '4px',
        })}
      >
        <span className={css({ fontFamily: 'display', fontSize: '15px', color: 'textMuted' })}>
          {entry.year}
        </span>
        <div className={css({ minWidth: '0px' })}>
          <p
            className={css({
              margin: '0px',
              fontSize: 'base',
              fontWeight: 'bold',
              lineHeight: '1.5',
            })}
          >
            {who}
          </p>
          {entry.description ? (
            <p
              className={css({
                marginTop: '6px',
                marginBottom: '0px',
                fontSize: 'sm',
                color: 'textMuted',
                maxWidth: '60ch',
                lineHeight: '1.55',
              })}
            >
              {entry.description}
            </p>
          ) : null}
        </div>
      </div>
      <span
        className={css({
          flex: 'none',
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          border: '1.5px solid',
          borderColor: 'accent',
          color: 'accent',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'display',
          fontWeight: 'bold',
          fontSize: '13px',
          transform: 'rotate(-6deg)',
        })}
      >
        OK
      </span>
    </li>
  )
}
