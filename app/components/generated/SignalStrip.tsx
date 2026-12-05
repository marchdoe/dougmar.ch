import { css } from '../../../styled-system/css'
import { Reveal } from './Reveal'

type Signal = { label: string; text: string; score?: string; muted: boolean }

const signals: Signal[] = [
  { label: 'Red Wings', text: 'Detroit fall ', score: '3–6', muted: false },
  { label: 'Markets', text: 'SPY 728.08, down 1.5%', muted: true },
  { label: 'Dateline', text: 'Aldie, VA · overcast 64° · Dec 5, 2026', muted: true },
]

const plain = css({ fontSize: '16px', fontWeight: 'bold', color: 'text' })
const quiet = css({ fontSize: '16px', fontWeight: 'normal', color: 'textMuted' })

export function SignalStrip() {
  return (
    <Reveal label="Elsewhere today">
      <div
        className={css({
          display: 'grid',
          gridTemplateColumns: { base: '1fr', md: 'repeat(3, 1fr)' },
          columnGap: { base: '0', md: '40px' },
          paddingTop: { base: '44px', md: '64px' },
          paddingBottom: { base: '52px', md: '72px' },
          paddingInline: { base: '24px', md: '5vw' },
          borderTopWidth: '1px',
          borderTopStyle: 'solid',
          borderTopColor: 'border',
        })}
      >
        {signals.map((sig) => (
          <div
            key={sig.label}
            className={css({
              paddingBlock: '18px',
              borderBottomWidth: { base: '1px', md: '0' },
              borderBottomStyle: 'solid',
              borderBottomColor: 'border',
              display: 'flex',
              flexDirection: 'column',
              gap: '4px',
            })}
          >
            <span
              className={css({
                fontSize: '12px',
                fontWeight: 'bold',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'textFaint',
              })}
            >
              {sig.label}
            </span>
            <span className={sig.muted ? quiet : plain}>
              {sig.text}
              {sig.score ? (
                <span
                  className={css({
                    // dark scheme: accent sits under 4.5:1 on bg, accentAlt clears it
                    color: { base: 'accent', _dark: 'accentAlt' },
                    fontWeight: 'bold',
                  })}
                >
                  {sig.score}
                </span>
              ) : null}
            </span>
          </div>
        ))}
      </div>
    </Reveal>
  )
}
