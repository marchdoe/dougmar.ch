import { css } from '../../../styled-system/css'
import { MonthGrid } from './MonthGrid'
import { YearHead } from './MonthHead'
import { january } from './months'

const sheet = css({
  bg: 'accent',
  color: 'accentText',
  minWidth: '0',
  paddingTop: { base: '14px', xl: '32px' },
  paddingBottom: { base: '16px', xl: '0px' },
  paddingInline: { base: '16px', md: '28px', xl: '32px' },
  gridColumn: { base: 'auto', xl: '1 / 4' },
  gridRow: { base: 'auto', xl: '1' },
})

const weekday = css({
  display: { base: 'none', md: 'block' },
  marginBottom: { base: '0px', md: '10px', xl: '12px' },
})

const cell = css({
  fontSize: { base: '16px', md: '22px', xl: '26px' },
  height: { base: '22px', md: '32px', xl: '42px' },
  lineHeight: { base: '22px', md: '32px', xl: '42px' },
})

// The negative right margin only widens the box around the numeral, so the
// figure never measures wider than its own cell.
const today = css({
  fontSize: { base: '84px', md: '160px' },
  height: { base: '65px', md: '120px' },
  lineHeight: { base: '69px', md: '128px' },
  marginLeft: { base: '-11px', md: '-24px' },
  marginRight: { base: '-4px', md: '-8px' },
})

const holiday = css({
  fontFamily: 'display',
  textTransform: 'uppercase',
  gridColumn: '1 / 6',
  gridRow: { base: '1', md: '2' },
  alignSelf: 'end',
  fontSize: { base: '25px', md: '48px', xl: 'min(48px, 3.3vw)' },
  lineHeight: '0.92',
  paddingBottom: '3px',
})

export function JanuarySheet() {
  return (
    <section className={sheet}>
      <YearHead name={january.name} year="2027" />
      <MonthGrid
        month={january}
        className={css({ alignItems: 'end', marginTop: { base: '10px', xl: '22px' } })}
        weekday={weekday}
        tone="white"
        cell={cell}
        firstCell={today}
        before={
          <span className={holiday}>
            New Year's
            <br />
            Day
          </span>
        }
      />
    </section>
  )
}
