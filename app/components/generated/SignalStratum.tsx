import { css } from '../../../styled-system/css'
import { Label } from './Label'
import { SignalRow } from './SignalRow'

const signals = [
  { k: 'Hero World Challenge, Final', v: 'Scheffler 22 under. Young 20 under.', note: '' },
  { k: 'Detroit Lions', v: 'Lions 20–12.', note: 'Win.' },
  { k: 'Markets', v: 'SPY 728.08,', note: 'down 1.50%.' },
  { k: 'Weather', v: '59°F, patchy rain.', note: '' },
  { k: 'Moon', v: 'New moon.', note: '1.5% lit.' },
]

export function SignalStratum() {
  return (
    <>
      <Label className={css({ color: 'fieldInkMuted' })}>Aldie, Virginia, 7 Dec 2026</Label>
      <div className={css({ display: 'flex', flexDirection: 'column', gap: '22px' })}>
        {signals.map((s) => (
          <SignalRow key={s.k} k={s.k} v={s.v} note={s.note} />
        ))}
      </div>
      <p
        className={css({
          color: 'fieldInkMuted',
          textStyle: 'base',
          borderTopWidth: '1px',
          borderTopStyle: 'solid',
          borderTopColor: 'fieldBorder',
          paddingTop: '20px',
          maxWidth: '50ch',
        })}
      >
        On rotation: My Morning Jacket, The War on Drugs, Guided by Voices.
      </p>
    </>
  )
}
