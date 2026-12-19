import { css, cx } from '../../../styled-system/css'
import { BrandLockup } from '../BrandLockup'
import { capClass } from './cap'
import { Spindle } from './Spindle'
import type { Track } from './tracks'

export function TrackLabel({ track }: { track: Track }) {
  // Experiments sit on the cream B-side label, where the full-colour mark fails 3:1, so they take single-color.
  const tone =
    track.side === 'a'
      ? css({ bg: 'accent', color: 'accentText' })
      : css({ bg: 'surface', color: 'text' })
  const mode = track.side === 'a' ? 'original' : 'single-color'
  return (
    <div
      className={cx(
        css({
          position: 'relative',
          width: 'var(--lw)',
          height: 'var(--lw)',
          borderRadius: 'full',
          display: 'grid',
          gridTemplateRows: '1fr var(--mid) 1fr',
          gridTemplateColumns: '100%',
          textAlign: 'center',
        }),
        tone
      )}
    >
      <div
        className={css({
          gridRow: '1',
          gridColumn: '1',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          alignItems: 'center',
          gap: '10px',
          paddingBottom: '14px',
          paddingInline: '24px',
        })}
      >
        <BrandLockup variant="mark-only-md" mode={mode} roleLine />
        <h1
          className={css({
            fontFamily: 'display',
            fontWeight: 'bold',
            fontSize: 'var(--t)',
            lineHeight: '0.95',
            letterSpacing: '-0.03em',
            fontVariationSettings: '"opsz" 96',
          })}
        >
          {track.project.title}
        </h1>
      </div>
      <Spindle tone={track.side} left={track.no} right={track.project.type} />
      <div
        className={css({
          gridRow: '3',
          gridColumn: '1',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          paddingTop: '14px',
        })}
      >
        <div className={capClass}>{String(track.project.year)}</div>
      </div>
    </div>
  )
}
