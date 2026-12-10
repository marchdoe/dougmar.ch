import { css } from '../../../styled-system/css'

const names = ['Cummins', 'Cocha', 'VanDerLaan', 'Chandler', 'Trace']

export function Leaderboard() {
  return (
    <aside
      className={css({
        bg: 'field',
        color: 'fieldInk',
        paddingTop: '40px',
        paddingBottom: '44px',
        paddingInline: 'clamp(24px, 6vw, 112px)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: '4px',
        gridColumn: { lg: '3' },
        gridRow: { lg: '1' },
      })}
    >
      {/* mockup kicker is fieldBorder; fieldInkMuted used so 12px caps clear 4.5:1 on field */}
      <div
        className={css({
          textStyle: '2xs',
          letterSpacing: '0.16em',
          textTransform: 'uppercase',
          color: 'fieldInkMuted',
          fontWeight: 'semibold',
          marginBottom: '6px',
        })}
      >
        Q-School · Live
      </div>
      <h2
        className={css({
          fontFamily: 'display',
          fontWeight: 'bold',
          fontSize: 'clamp(20px, 2vw, 26px)',
          lineHeight: '1.08',
          letterSpacing: '-0.01em',
          color: 'fieldInk',
          paddingBottom: '14px',
          borderBottomWidth: '1px',
          borderBottomStyle: 'solid',
          borderBottomColor: 'fieldBorder',
          marginBottom: '6px',
        })}
      >
        Five tied at two under.
      </h2>
      {names.map((name) => (
        <div
          key={name}
          className={css({
            display: 'grid',
            gridTemplateColumns: '28px 1fr auto',
            gap: '12px',
            alignItems: 'baseline',
            paddingBlock: '11px',
            borderBottomWidth: '1px',
            borderBottomStyle: 'solid',
            borderBottomColor: 'fieldBorder',
            textStyle: 'sm',
            fontVariantNumeric: 'tabular-nums',
          })}
        >
          <span
            className={css({ color: 'fieldInkMuted', textStyle: '2xs', letterSpacing: '0.06em' })}
          >
            T1
          </span>
          <span className={css({ color: 'fieldInk' })}>{name}</span>
          {/* mockup #5FDACD (accentLight) has no token; nearest semantic on field is fieldInkMuted */}
          <span className={css({ color: 'fieldInkMuted', fontWeight: 'bold', textStyle: 'base' })}>
            −2
          </span>
        </div>
      ))}
    </aside>
  )
}
