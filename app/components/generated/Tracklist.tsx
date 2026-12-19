import { css, cx } from '../../../styled-system/css'
import { capClass, DOT } from './cap'
import type { Track } from './tracks'

function TrackRow({ track }: { track: Track }) {
  return (
    <li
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
          gridTemplateColumns: { base: '34px minmax(0, 1fr)', xl: '56px minmax(0, 1fr) auto' },
          gridTemplateAreas: { base: '"no t" ". m"', xl: '"no t m"' },
          alignItems: 'baseline',
          columnGap: '8px',
          rowGap: '2px',
          paddingTop: { base: '12px', xl: '16px' },
          paddingBottom: { base: '10px', xl: '12px' },
          minHeight: '44px',
        })}
      >
        <span
          className={css({
            gridArea: 'no',
            fontWeight: '700',
            fontSize: { base: '14px', xl: '16px' },
            color: 'textMuted',
          })}
        >
          {track.no}
        </span>
        <span
          className={css({
            gridArea: 't',
            minWidth: '0',
            fontFamily: 'display',
            fontWeight: '700',
            fontSize: { base: '28px', md: '32px', xl: '48px' },
            lineHeight: '1.05',
            letterSpacing: '-0.02em',
          })}
        >
          {track.project.title}
        </span>
        <span
          className={css({
            gridArea: 'm',
            fontSize: { base: '14px', xl: '16px' },
            fontWeight: '600',
            color: 'textMuted',
            textAlign: { base: 'left', xl: 'right' },
            whiteSpace: 'nowrap',
          })}
        >
          {`${track.project.type}${DOT}${track.project.year}`}
        </span>
      </a>
    </li>
  )
}

export function TrackSide({
  title,
  resultLabel,
  result,
  tracks,
}: {
  title: string
  resultLabel: string
  result: string
  tracks: Track[]
}) {
  return (
    <div className={css({ marginBottom: { base: '32px', xl: '56px' } })}>
      <div
        className={css({
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          gap: '12px',
          paddingBottom: '8px',
          borderBottom: '3px solid',
          borderBottomColor: 'borderStrong',
        })}
      >
        <h2
          className={css({
            flexShrink: '0',
            fontFamily: 'display',
            fontWeight: '800',
            fontSize: { base: '36px', xl: '56px' },
            lineHeight: '1',
            letterSpacing: '-0.025em',
          })}
        >
          {title}
        </h2>
        <div
          className={css({
            minWidth: '0',
            fontFamily: 'display',
            fontWeight: '700',
            fontSize: { base: '22px', xl: '32px' },
            lineHeight: '1.05',
            textAlign: 'right',
          })}
        >
          <small
            className={cx(
              capClass,
              css({ display: 'block', color: 'textMuted', marginBottom: '2px' })
            )}
          >
            {resultLabel}
          </small>
          {result}
        </div>
      </div>
      <ol className={css({ listStyle: 'none' })}>
        {tracks.map((track) => (
          <TrackRow key={track.no} track={track} />
        ))}
      </ol>
    </div>
  )
}
