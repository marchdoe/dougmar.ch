import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'
import { BrandLockup } from '../BrandLockup'
import { MonthGrid } from './MonthGrid'
import { march } from './months'

const sheet = css({
  bg: 'surface',
  minWidth: '0',
  paddingTop: { base: '14px', md: '32px' },
  paddingBottom: { base: '14px', md: '28px' },
  paddingInline: { base: '16px', md: '28px', xl: '40px' },
  gridColumn: { base: '1 / -1', xl: '7 / 13' },
  gridRow: { base: 'auto', xl: '1 / 3' },
})

// Hero register, set at the mockup's measured sizes so the name fills the sheet.
// The name runs 3.93em wide, so the base size keeps it a few pixels inside its
// column from 360 up to the 160px cap.
// The block margins are zeroed here because the default h1 margin is sized in em
// and opens a 107px band above and below the name at 160px.
const name = css({
  fontFamily: 'display',
  fontWeight: 'normal',
  textTransform: 'uppercase',
  textAlign: 'left',
  fontSize: {
    base: 'min(160px, calc(25.4vw - 8px))',
    md: '160px',
    xl: 'min(160px, calc(12.8vw - 21px))',
  },
  lineHeight: '0.78',
  paddingTop: '5px',
  marginTop: '0px',
  marginBottom: '0px',
  marginLeft: { base: '-3px', md: '-6px' },
  whiteSpace: 'nowrap',
  animation: 'settle 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
  animationDelay: '0ms',
})

const role = css({
  fontSize: { base: '17px', md: '26px' },
  lineHeight: '1.2',
  fontWeight: '600',
  marginTop: { base: '7px', md: '14px' },
  marginBottom: '0px',
  animation: 'settle 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
  animationDelay: '80ms',
})

const cell = css({
  fontSize: { base: '32px', md: '48px', xl: '56px' },
  height: { base: '34px', md: '66px', xl: '74px' },
  lineHeight: { base: '36px', md: '70px', xl: '79px' },
})

const mark = css({
  gridColumn: { base: '5 / 8', md: '7' },
  justifySelf: { base: 'end', md: 'start' },
  lineHeight: '1',
})

export function MarchSheet() {
  return (
    <section className={sheet}>
      <h1 className={name}>{identity.name}</h1>
      <p className={role}>{identity.role}</p>
      <MonthGrid
        month={march}
        className={css({ alignItems: 'center', marginTop: { base: '12px', md: '24px' } })}
        weekday={css({ marginBottom: '3px' })}
        cell={cell}
        redSundays
      >
        <div className={mark}>
          <BrandLockup variant="mark-only-md" mode="original" />
        </div>
      </MonthGrid>
    </section>
  )
}
