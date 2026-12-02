import { css } from '../../../styled-system/css'
import { SignalRow } from './SignalRow'

const signals = [
  { label: 'Temperature', value: '33°F', num: true, up: false },
  { label: 'Feels like', value: '30°F', num: true, up: false },
  { label: 'Red Wings, home', value: '1–3', num: true, up: false },
  { label: 'SPY', value: '+0.84%', num: true, up: true },
  { label: 'Moon · last quarter', value: '37% lit', num: true, up: false },
  { label: 'Hero World Challenge', value: 'tees off, no card yet', num: false, up: false },
]

export function SignalRail() {
  return (
    <aside
      className={css({
        bg: 'surface',
        paddingInline: 'clamp(24px, 6vw, 112px)',
        paddingBlock: 'clamp(40px, 6vw, 64px)',
        display: 'flex',
        flexDirection: 'column',
        lg: { minHeight: '86vh', order: '-1', paddingTop: 'clamp(100px, 11vw, 150px)' },
      })}
    >
      <h2
        className={css({
          textStyle: 'md',
          letterSpacing: '0.04em',
          color: 'text',
          marginBottom: 'clamp(20px, 3vw, 32px)',
        })}
      >
        Today, the quiet facts
      </h2>
      <div
        className={css({
          borderBottomWidth: '1px',
          borderBottomStyle: 'solid',
          borderBottomColor: 'borderStrong',
        })}
      >
        {signals.map((signal) => (
          <SignalRow
            key={signal.label}
            label={signal.label}
            value={signal.value}
            num={signal.num}
            up={signal.up}
          />
        ))}
      </div>
      <p
        className={css({
          marginTop: 'clamp(28px, 4vw, 40px)',
          textStyle: 'sm',
          letterSpacing: '0.04em',
          color: 'textMuted',
          fontStyle: 'italic',
        })}
      >
        <span
          className={css({
            display: 'block',
            fontStyle: 'normal',
            letterSpacing: 'wider',
            textTransform: 'uppercase',
            textStyle: '2xs',
            color: 'textMuted',
            marginBottom: '1',
          })}
        >
          In memoriam
        </span>
        Haloti Ngata, 1984–2026
      </p>
    </aside>
  )
}
