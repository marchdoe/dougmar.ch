import { css } from '../../../styled-system/css'

export function yearSpan(years: number[]): string {
  if (years.length === 0) return ''
  const lo = Math.min(...years)
  const hi = Math.max(...years)
  return lo === hi ? String(lo) : `${lo}–${hi}`
}

export function ZoneHead({ label, count }: { label: string; count: string }) {
  return (
    <div
      className={css({
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'baseline',
        columnGap: '14px',
        rowGap: '1',
        borderBottomWidth: '1px',
        borderBottomStyle: 'solid',
        borderBottomColor: 'borderStrong',
        paddingBottom: '12px',
        marginBottom: '2',
      })}
    >
      <h2
        className={css({
          textStyle: '2xs',
          fontFamily: 'body',
          fontWeight: 'bold',
          letterSpacing: 'wider',
          textTransform: 'uppercase',
          color: 'accent',
        })}
      >
        {label}
      </h2>
      <span className={css({ textStyle: '2xs', letterSpacing: 'wide', color: 'textFaint' })}>
        {count}
      </span>
    </div>
  )
}
