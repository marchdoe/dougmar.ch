import { css } from '../../../styled-system/css'
import { LedgerRow } from './LedgerRow'

const strong = css({ color: 'text', fontWeight: 'normal' })

export function SignalLedger() {
  return (
    <section
      aria-label="Today's signals"
      className={css({
        bg: 'bg',
        borderTopWidth: '1px',
        borderTopStyle: 'solid',
        borderTopColor: 'borderStrong',
        paddingBlock: 'clamp(36px, 6vh, 72px)',
        paddingInline: 'clamp(24px, 6vw, 112px)',
        '@supports (animation-timeline: view())': {
          animationName: 'rise',
          animationTimeline: 'view()',
          animationRange: 'entry 0% entry 40%',
          animationFillMode: 'both',
        },
      })}
    >
      <div
        className={css({
          display: 'grid',
          gridTemplateColumns: { base: '1fr', xl: '1fr 1fr' },
          columnGap: { base: '0', xl: 'clamp(32px, 5vw, 96px)' },
        })}
      >
        <LedgerRow k="Hero World Ch.">
          Brennan at the turn{' '}
          <span
            className={css({
              fontFamily: 'display',
              fontWeight: 'bold',
              fontSize: '28px',
              lineHeight: '1',
              color: 'accent',
              fontVariantNumeric: 'tabular-nums',
            })}
          >
            −2
          </span>
        </LedgerRow>
        <LedgerRow k="Market">
          <b className={strong}>SPY 738.86</b>, down 0.03%
        </LedgerRow>
        <LedgerRow k="Aldie, Virginia">
          Cloudy, <b className={strong}>50°F</b>
        </LedgerRow>
        <LedgerRow k="Moon">
          Waning crescent, <b className={strong}>26% lit</b>
        </LedgerRow>
        <LedgerRow k="In memoriam">Warren Buffett, 1930–2026</LedgerRow>
        <LedgerRow k="Quote">Charles Darwin, on his own method</LedgerRow>
      </div>
    </section>
  )
}
