import { css } from '../../../styled-system/css'
import { personal } from '../../content/about'
import { SignalRow } from './SignalRow'

export function PersonalRail() {
  return (
    <aside
      className={css({
        bg: 'surface',
        paddingInline: '6',
        paddingBlock: '6',
      })}
    >
      <h2
        className={css({
          textStyle: 'md',
          letterSpacing: '0.04em',
          color: 'text',
          marginBottom: '5',
        })}
      >
        Off the clock
      </h2>
      <div
        className={css({
          borderBottomWidth: '1px',
          borderBottomStyle: 'solid',
          borderBottomColor: 'borderStrong',
        })}
      >
        <SignalRow label="Holes in one" value={String(personal.holesInOne)} num up />
        <SignalRow label="Sport" value={personal.sport} />
        <SignalRow label="Teams" value={personal.teams.join(', ')} />
        <SignalRow label="Current focus" value={personal.currentFocus} />
      </div>
    </aside>
  )
}
