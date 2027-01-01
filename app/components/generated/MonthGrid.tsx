import type { CSSProperties, ReactNode } from 'react'
import { css, cx } from '../../../styled-system/css'
import type { Month } from './months'

const WEEKDAYS = [
  { id: 'sun', letter: 'S' },
  { id: 'mon', letter: 'M' },
  { id: 'tue', letter: 'T' },
  { id: 'wed', letter: 'W' },
  { id: 'thu', letter: 'T' },
  { id: 'fri', letter: 'F' },
  { id: 'sat', letter: 'S' },
]

const grid = css({ display: 'grid', gridTemplateColumns: 'repeat(7, minmax(0, 1fr))' })

const weekdayBase = css({
  fontFamily: 'body',
  fontSize: { base: '12px', md: '14px' },
  fontWeight: '600',
  lineHeight: '1',
})

const TONE = {
  faint: css({ color: 'textFaint' }),
  white: css({ color: 'accentText' }),
  field: css({ color: 'fieldInkMuted' }),
}

const red = css({ color: 'accent' })

const dayBase = css({ fontFamily: 'display', gridColumnStart: 'var(--col, auto)' })

// The disc is the numeral's own box, so the figure always fits inside it. The
// 2px of top padding sets the disc a pixel high, and the negative block margins
// keep it from growing the row.
const ring = css({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  boxSizing: 'border-box',
  width: 'var(--dot, 36px)',
  height: 'var(--dot, 36px)',
  paddingTop: '2px',
  marginTop: '-2px',
  marginBottom: '-2px',
  borderRadius: 'full',
  bg: 'accent',
  color: 'accentText',
  lineHeight: '1',
})

// Pull the disc left by half its spare width, so the numeral stays in line with
// the uncircled days in its column.
const oneDigit = css({ marginLeft: 'calc((1ch - var(--dot, 36px)) / 2)' })
const twoDigits = css({ marginLeft: 'calc((2ch - var(--dot, 36px)) / 2)' })

function CircledDay({ day }: { day: number }) {
  return <span className={cx(ring, day < 10 ? oneDigit : twoDigits)}>{day}</span>
}

export function dayNumbers(count: number): number[] {
  return Array.from({ length: count }, (_, index) => index + 1)
}

type DayCellProps = {
  day: number
  first: number
  className: string
  circled?: boolean
  redSundays?: boolean
}

export function DayCell({ day, first, className, circled, redSundays }: DayCellProps) {
  const sunday = redSundays && (first + day - 1) % 7 === 0
  const start = day === 1 ? ({ '--col': String(first + 1) } as CSSProperties) : undefined
  return (
    <span style={start} className={cx(dayBase, className, sunday ? red : '')}>
      {circled ? <CircledDay day={day} /> : day}
    </span>
  )
}

type MonthGridProps = {
  month: Month
  className: string
  weekday: string
  cell: string
  tone?: keyof typeof TONE
  firstCell?: string
  circled?: number
  redSundays?: boolean
  before?: ReactNode
  children?: ReactNode
}

export function MonthGrid({
  month,
  className,
  weekday,
  cell,
  tone = 'faint',
  firstCell = cell,
  circled,
  redSundays,
  before,
  children,
}: MonthGridProps) {
  return (
    <div className={cx(grid, className)}>
      {WEEKDAYS.map(({ id, letter }) => (
        <span
          key={id}
          className={cx(weekdayBase, weekday, redSundays && id === 'sun' ? red : TONE[tone])}
        >
          {letter}
        </span>
      ))}
      {before}
      {dayNumbers(month.days).map((day) => (
        <DayCell
          key={day}
          day={day}
          first={month.first}
          className={day === 1 ? firstCell : cell}
          circled={day === circled}
          redSundays={redSundays}
        />
      ))}
      {children}
    </div>
  )
}
