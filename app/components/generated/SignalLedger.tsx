import type { CSSProperties } from 'react'
import { css } from '../../../styled-system/css'

type Part = { text: string; tick: boolean }
type Signal = { label: string; parts: Part[]; sub: string; fs: string; vfs: string; pad: string }

const signals: Signal[] = [
  {
    label: 'Detroit Lions vs. Chicago Bears',
    parts: [
      { text: '35–39', tick: false },
      { text: 'L −4', tick: true },
    ],
    sub: 'NFC North · lost by a field goal and change',
    fs: '21px',
    vfs: '23px',
    pad: '20px',
  },
  {
    label: 'Detroit Red Wings',
    parts: [
      { text: '2–3', tick: false },
      { text: 'L −1', tick: true },
    ],
    sub: 'Same weekend · a one-goal loss',
    fs: '19px',
    vfs: '19px',
    pad: '17px',
  },
  {
    label: 'SPY',
    parts: [
      { text: '▲', tick: true },
      { text: '+1.62%', tick: false },
    ],
    sub: 'The market, up for once',
    fs: '18px',
    vfs: '18px',
    pad: '14px',
  },
  {
    label: 'Ashburn, Virginia',
    parts: [{ text: '46°F', tick: false }],
    sub: 'Overcast · no change expected',
    fs: '16px',
    vfs: '16px',
    pad: '12px',
  },
  {
    label: 'Moon',
    parts: [{ text: '68%', tick: false }],
    sub: 'Last quarter · waning',
    fs: '15px',
    vfs: '15px',
    pad: '10px',
  },
  {
    label: 'Hero World Challenge',
    parts: [{ text: 'Tees off', tick: false }],
    sub: 'Golf · eighteen men, one leaderboard',
    fs: '14px',
    vfs: '14px',
    pad: '9px',
  },
  {
    label: 'Detroit, two sports, one weekend',
    parts: [{ text: '0–2', tick: true }],
    sub: 'The complication, totalled',
    fs: '14px',
    vfs: '14px',
    pad: '8px',
  },
]

// Mockup amber-glow tick. On the field ground, accent clears 4.5:1 in the dark
// scheme and accentAlt clears it in the light scheme, so each scheme takes its own.
const tickClass = css({ color: { base: 'accent', _light: 'accentAlt' }, fontWeight: 'bold' })

function SignalRow({ signal }: { signal: Signal }) {
  return (
    <div
      style={{ '--fs': signal.fs, '--vfs': signal.vfs, '--pad': signal.pad } as CSSProperties}
      className={css({
        display: 'grid',
        gridTemplateColumns: '1fr auto',
        alignItems: 'baseline',
        columnGap: '24px',
        rowGap: '4px',
        borderTopWidth: '1px',
        borderTopStyle: 'solid',
        borderTopColor: 'fieldBorder',
        paddingBlock: 'var(--pad)',
      })}
    >
      <span
        className={css({
          gridColumn: '1',
          gridRow: '1',
          fontSize: 'var(--fs)',
          lineHeight: '1.08',
          color: 'fieldInk',
          letterSpacing: '-0.005em',
        })}
      >
        {signal.label}
      </span>
      <span
        className={css({
          gridColumn: '2',
          gridRow: '1',
          fontSize: 'var(--vfs)',
          color: 'fieldInk',
          fontVariantNumeric: 'tabular-nums',
          whiteSpace: 'nowrap',
          textAlign: 'right',
          display: 'inline-flex',
          columnGap: '0.3em',
        })}
      >
        {signal.parts.map((part) => (
          <span key={part.text} className={part.tick ? tickClass : undefined}>
            {part.text}
          </span>
        ))}
      </span>
      <span
        className={css({
          gridColumn: '1 / -1',
          gridRow: '2',
          fontSize: '12px',
          color: 'fieldInkMuted',
          letterSpacing: '0.05em',
          textTransform: 'uppercase',
        })}
      >
        {signal.sub}
      </span>
    </div>
  )
}

export function SignalLedger() {
  return (
    <div
      className={css({
        bg: 'field',
        color: 'fieldInk',
        paddingTop: { base: '40px', lg: '96px' },
        paddingBottom: { base: '48px', lg: '96px' },
        paddingInline: { base: '24px', lg: '5vw' },
        minHeight: { base: '94vh', lg: '100vh' },
        display: 'flex',
        flexDirection: 'column',
        minWidth: '0',
        fontFamily: 'body',
      })}
    >
      <h2
        className={css({
          fontFamily: 'display',
          fontWeight: 'normal',
          fontSize: 'clamp(26px, 4.4vw, 40px)',
          lineHeight: '1.1',
          letterSpacing: '-0.005em',
          color: 'fieldInk',
          maxWidth: { base: '24ch', xl: '20ch' },
        })}
      >
        but men insist on making it complicated.
      </h2>
      <div
        className={css({
          marginTop: '26px',
          flex: '1',
          display: 'flex',
          flexDirection: 'column',
          borderTopWidth: '1px',
          borderTopStyle: 'solid',
          borderTopColor: 'fieldBorder',
        })}
      >
        {/* Mockup sets this head at 10px; raised to the 12px floor. */}
        <div
          className={css({
            fontSize: '12px',
            letterSpacing: 'widest',
            textTransform: 'uppercase',
            color: 'fieldInkMuted',
            marginTop: '12px',
            marginBottom: '2px',
            fontWeight: 'bold',
            display: 'flex',
            justifyContent: 'space-between',
            gap: '16px',
          })}
        >
          <span>Today, overcomplicated</span>
          <span>Sun 29 Nov</span>
        </div>
        {signals.map((signal) => (
          <SignalRow key={signal.label} signal={signal} />
        ))}
      </div>
    </div>
  )
}
