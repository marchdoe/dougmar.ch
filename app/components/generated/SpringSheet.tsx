import { css, cx } from '../../../styled-system/css'
import { identity } from '../../content/about'
import { DayCell, dayNumbers, MonthGrid } from './MonthGrid'
import { april, may } from './months'

const sheet = css({
  minWidth: '0',
  display: { base: 'block', md: 'grid' },
  gridTemplateColumns: {
    md: 'minmax(0, 1fr) minmax(0, 1fr)',
    xl: 'minmax(0, 1.3fr) minmax(0, 1fr)',
  },
  gap: { md: '32px', xl: '40px' },
  paddingTop: { base: '32px', xl: '36px' },
  paddingBottom: { base: '32px', xl: '40px' },
  paddingInline: { base: '16px', md: '28px', xl: '32px' },
  gridColumn: { base: '1 / -1', xl: '1 / 7' },
  borderTopWidth: { base: '0px', xl: '3px' },
  borderTopStyle: 'solid',
  borderTopColor: 'borderStrong',
})

const statement = css({
  fontSize: { base: '19px', xl: '22px' },
  lineHeight: { base: '1.5', xl: '1.55' },
  fontWeight: '500',
  maxWidth: '50ch',
})

const cell = css({
  fontSize: '24px',
  height: { base: '40px', xl: '42px' },
  lineHeight: { base: '42px', xl: '44px' },
  paddingLeft: '8px',
})

const label = css({
  fontFamily: 'display',
  textTransform: 'uppercase',
  fontSize: '40px',
  height: { base: '40px', xl: '42px' },
  lineHeight: { base: '42px', xl: '44px' },
  paddingLeft: '8px',
})

const aprilLabel = css({ gridColumn: '1 / 5', gridRow: '2' })
const mayLabel = css({ gridColumn: '3 / 8' })
const mayGround = css({ bg: 'surface' })

export function SpringSheet() {
  return (
    <section className={sheet}>
      <p className={statement}>{identity.statement}</p>
      <MonthGrid
        month={april}
        className={css({
          alignItems: 'end',
          alignContent: 'start',
          marginTop: { base: '28px', md: '0px' },
        })}
        weekday={css({
          paddingBottom: '8px',
          paddingLeft: '8px',
          marginBottom: { base: '0px', xl: '6px' },
        })}
        cell={cell}
        before={<span className={cx(label, aprilLabel)}>{april.name}</span>}
      >
        {dayNumbers(may.days).map((day) => (
          <DayCell key={`may-${day}`} day={day} first={may.first} className={cx(cell, mayGround)} />
        ))}
        <span className={cx(label, mayLabel, mayGround)}>{may.name}</span>
      </MonthGrid>
    </section>
  )
}
