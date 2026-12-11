import { css } from '../../../styled-system/css'

export function ScorePlate() {
  return (
    <div
      className={css({
        boxSizing: 'border-box',
        minWidth: '0',
        marginTop: { base: '28px', lg: '0' },
        width: { base: '100%', lg: 'clamp(260px, 32vw, 420px)' },
        maxWidth: '420px',
        bg: 'field',
        border: '2px solid',
        borderColor: 'fieldBorder',
        borderRadius: 'md',
        paddingTop: '22px',
        paddingInline: { base: '18px', sm: '24px' },
        paddingBottom: '20px',
        color: 'fieldInk',
        position: { base: 'static', lg: 'absolute' },
        top: { lg: '120px' },
        left: { lg: '6vw' },
      })}
    >
      {/* mockup's "Final — Detroit" carried with a comma; no dashes in copy */}
      {/* fieldInkMuted measured under 4.5:1 on field, so small labels take fieldInk */}
      <div
        className={css({
          fontSize: 'xs',
          fontWeight: 'bold',
          textTransform: 'uppercase',
          letterSpacing: 'widest',
          color: 'fieldInk',
          marginBottom: '6px',
        })}
      >
        Final, Detroit
      </div>
      <div
        className={css({
          fontFamily: 'display',
          fontSize: 'clamp(52px, 9vw, 72px)',
          lineHeight: '0.92',
          letterSpacing: '-0.01em',
          color: 'fieldInk',
        })}
      >
        110–93
      </div>
      <div
        className={css({
          height: '2px',
          bg: 'fieldBorder',
          marginTop: '14px',
          marginBottom: '12px',
        })}
      />
      <div className={css({ fontSize: 'sm', fontWeight: 'bold', color: 'fieldInk' })}>
        Q-School: three tied at −6
      </div>
      <div className={css({ fontSize: 'xs', color: 'fieldInk', marginTop: '2px' })}>
        Trace · Pak · Dumont de Chassart
      </div>
    </div>
  )
}
