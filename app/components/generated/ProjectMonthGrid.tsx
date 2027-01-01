import { css } from '../../../styled-system/css'
import type { Ground } from './grounds'
import { MonthGrid } from './MonthGrid'
import type { Month } from './months'

const grid = css({ alignItems: 'end' })
const wideGrid = css({ alignItems: 'end', '--dot': { base: '36px', xl: '50px' } })

const cell = css({
  fontSize: { base: '22px', xl: '24px' },
  height: { base: '38px', xl: '42px' },
  lineHeight: { base: '38px', xl: '42px' },
})

const wideCell = css({
  fontSize: { base: '22px', xl: '32px' },
  height: { base: '38px', xl: '48px' },
  lineHeight: { base: '38px', xl: '48px' },
})

const weekday = css({ marginBottom: '4px' })

type ProjectMonthGridProps = {
  month: Month
  ground: Ground
  circled?: number
  wide?: boolean
}

export function ProjectMonthGrid({ month, ground, circled, wide = false }: ProjectMonthGridProps) {
  return (
    <div aria-hidden="true">
      <MonthGrid
        month={month}
        className={wide ? wideGrid : grid}
        weekday={weekday}
        tone={ground === 'field' ? 'field' : 'faint'}
        cell={wide ? wideCell : cell}
        circled={circled}
        redSundays={ground === 'surface'}
      />
    </div>
  )
}
