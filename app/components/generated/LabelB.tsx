import { css, cx } from '../../../styled-system/css'
import { capClass, DOT } from './cap'
import { Score } from './Score'
import { Spindle } from './Spindle'
import { sideBTracks, yearRange } from './tracks'

export function LabelB() {
  const range = yearRange(sideBTracks)
  return (
    <div
      className={css({
        position: 'relative',
        width: 'var(--lw)',
        height: 'var(--lw)',
        borderRadius: 'full',
        bg: 'surface',
        color: 'text',
        display: 'grid',
        gridTemplateRows: '1fr var(--mid) 1fr',
        gridTemplateColumns: '100%',
        textAlign: 'center',
      })}
    >
      <div
        className={css({
          gridRow: '1',
          gridColumn: '1',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          alignItems: 'center',
          paddingBottom: '12px',
        })}
      >
        <p
          className={css({
            fontFamily: 'display',
            fontWeight: '800',
            fontSize: 'var(--who)',
            lineHeight: '0.95',
            letterSpacing: '-0.03em',
          })}
        >
          Doug
          <br />
          March
        </p>
        <div className={cx(capClass, css({ color: 'textMuted', marginTop: '6px' }))}>
          {`B1 to B${sideBTracks.length}${DOT}Experiments`}
        </div>
      </div>
      <Spindle tone="b" left="Side B" right="45 rpm" />
      <div
        className={css({
          gridRow: '3',
          gridColumn: '1',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          paddingTop: '12px',
        })}
      >
        <Score tone="b" label="Red Wings" value="2–5" />
        <div
          className={cx(capClass, css({ color: 'textMuted', marginTop: '6px' }))}
        >{`Final${DOT}${range}`}</div>
      </div>
    </div>
  )
}
