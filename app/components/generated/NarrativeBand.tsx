import { css } from '../../../styled-system/css'

export function NarrativeBand({
  label,
  body,
  onField,
}: {
  label: string
  body: string
  onField: boolean
}) {
  return (
    <section
      className={css({
        bg: onField ? 'field' : 'bg',
        color: onField ? 'fieldInk' : 'text',
        paddingBlock: 'clamp(40px, 6vw, 96px)',
        paddingInline: '6vw',
        display: { base: 'block', md: 'grid' },
        gridTemplateColumns: { md: 'repeat(12, 1fr)' },
        columnGap: { md: 'clamp(16px, 2vw, 32px)' },
        alignItems: 'start',
        '@supports (animation-timeline: view())': {
          animationName: 'rise',
          animationTimeline: 'view()',
          animationRange: 'entry 0% entry 40%',
          animationFillMode: 'both',
        },
      })}
    >
      <h2
        className={css({
          gridColumn: { md: '1 / 6' },
          fontFamily: 'display',
          fontWeight: 'bold',
          textTransform: 'uppercase',
          fontSize: { base: 'clamp(1.75rem, 8vw, 3rem)', md: '3.6vw' },
          lineHeight: '1',
          letterSpacing: 'normal',
          minWidth: '0',
          color: onField ? 'fieldInk' : 'text',
          marginBottom: { base: '16px', md: '0' },
        })}
      >
        {label}
      </h2>
      <p
        className={css({
          gridColumn: { md: '6 / 13' },
          margin: '0',
          textStyle: 'lede',
          lineHeight: '1.55',
          maxWidth: '48ch',
          color: onField ? 'fieldInk' : 'text',
        })}
      >
        {body}
      </p>
    </section>
  )
}
