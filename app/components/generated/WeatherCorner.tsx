import { css } from '../../../styled-system/css'

function Wind() {
  return (
    <p
      className={css({
        display: { base: 'none', md: 'block' },
        position: 'absolute',
        left: { md: '32px', xl: '48px' },
        top: { md: '24px', xl: '40px' },
        fontSize: { base: '14px', xl: '18px' },
        lineHeight: '1.3',
        fontWeight: '600',
      })}
    >
      <b
        className={css({
          display: 'block',
          fontWeight: 'bold',
          fontSize: { base: '24px', xl: '40px' },
          lineHeight: '1',
          letterSpacing: '-0.03em',
          marginBottom: { base: '4px', xl: '6px' },
        })}
      >
        17.9 mph
      </b>
      Wind from NW
      <svg
        className={css({
          display: 'block',
          stroke: 'text',
          width: { base: '40px', xl: '72px' },
          height: { base: '40px', xl: '72px' },
          marginTop: { base: '12px', xl: '18px' },
        })}
        viewBox="0 0 72 72"
        fill="none"
        strokeWidth={7}
        aria-hidden="true"
      >
        <path d="M4 4L64 64M66 26V66H26" />
      </svg>
    </p>
  )
}

function Temperature() {
  return (
    <p
      className={css({
        display: { base: 'flex', md: 'block' },
        alignItems: 'baseline',
        gap: '8px',
        position: { base: 'static', md: 'absolute' },
        left: { md: '32px', xl: '48px' },
        bottom: { md: '0' },
      })}
    >
      <b
        className={css({
          display: 'block',
          fontWeight: 'bold',
          fontSize: { base: '28px', md: '48px', xl: '80px' },
          lineHeight: { base: '1', xl: '0.9' },
          letterSpacing: { base: '-0.03em', xl: '-0.05em' },
        })}
      >
        39.9°F
      </b>
      <span
        className={css({
          display: 'block',
          fontWeight: '600',
          fontSize: { base: '14px', xl: '18px' },
          lineHeight: '1.2',
          marginTop: { base: '0', md: '6px', xl: '8px' },
        })}
      >
        Light drizzle
      </span>
    </p>
  )
}

export function WeatherCorner() {
  return (
    <div
      className={css({
        position: { base: 'relative', md: 'absolute' },
        inset: { md: '0' },
        zIndex: 2,
        boxSizing: 'border-box',
        display: { base: 'flex', md: 'block' },
        alignItems: 'center',
        height: { base: '48px', md: 'auto' },
        paddingTop: { base: '4px', md: '0' },
        paddingInline: { base: '16px', md: '0' },
        pointerEvents: 'none',
      })}
    >
      <Wind />
      <Temperature />
    </div>
  )
}
