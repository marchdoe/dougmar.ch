import { css, cx } from '../../../styled-system/css'
import { capClass } from './cap'
import { allTracks } from './tracks'

export function OtherTracks() {
  return (
    <div>
      <div className={cx(capClass, css({ color: 'textMuted', marginBottom: '10px' }))}>
        On this record
      </div>
      <ol
        className={css({
          listStyle: 'none',
          borderTop: '3px solid',
          borderTopColor: 'borderStrong',
        })}
      >
        {allTracks.map((track) => (
          <li
            key={track.no}
            className={css({
              borderBottom: '1px solid',
              borderBottomColor: 'borderStrong',
              fontSize: '16px',
            })}
          >
            <a
              href={`/work/${track.project.slug}`}
              className={css({
                display: 'grid',
                gridTemplateColumns: '40px minmax(0, 1fr)',
                alignItems: 'baseline',
                columnGap: '8px',
                minHeight: '44px',
                paddingBlock: '10px',
              })}
            >
              <span className={css({ fontWeight: '700', fontSize: '14px', color: 'textMuted' })}>
                {track.no}
              </span>
              <span
                className={css({
                  fontFamily: 'display',
                  fontWeight: '700',
                  fontSize: '20px',
                  lineHeight: '1.1',
                  letterSpacing: '-0.015em',
                })}
              >
                {track.project.title}
              </span>
            </a>
          </li>
        ))}
      </ol>
    </div>
  )
}
