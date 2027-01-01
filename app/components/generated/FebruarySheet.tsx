import { css } from '../../../styled-system/css'
import { MonthGrid } from './MonthGrid'
import { MonthName } from './MonthHead'
import { february } from './months'

const sheet = css({
  display: 'flex',
  flexDirection: 'column',
  minWidth: '0',
  paddingTop: { base: '14px', xl: '32px' },
  paddingBottom: { base: '16px', xl: '22px' },
  paddingInline: { base: '16px', md: '28px', xl: '32px' },
  gridColumn: { base: 'auto', xl: '4 / 7' },
  gridRow: { base: 'auto', xl: '1 / 3' },
})

const weekday = css({
  display: { base: 'none', md: 'block' },
  marginBottom: { base: '0px', md: '10px', xl: '12px' },
})

const cell = css({
  fontSize: { base: '16px', md: '22px', xl: '26px' },
  height: { base: '18px', md: '32px', xl: '42px' },
  lineHeight: { base: '18px', md: '32px', xl: '42px' },
})

const nav = css({
  display: 'flex',
  flexDirection: 'column',
  marginTop: 'auto',
  paddingTop: { base: '0px', md: '16px' },
})

const navLink = css({
  display: 'block',
  fontFamily: 'display',
  textTransform: 'uppercase',
  fontSize: { base: '52px', md: '96px', xl: 'min(112px, calc(8.4vw - 9px))' },
  height: { base: '50px', md: '80px', xl: '92px' },
  lineHeight: { base: '54px', md: '86px', xl: '100px' },
  _hover: { textDecoration: 'underline', textDecorationThickness: '5px' },
})

export function FebruarySheet() {
  return (
    <section className={sheet}>
      <MonthName>{february.name}</MonthName>
      <MonthGrid
        month={february}
        className={css({ alignItems: 'end', marginTop: { base: '10px', xl: '22px' } })}
        weekday={weekday}
        cell={cell}
      />
      <nav className={nav} aria-label="Main">
        <a href="/work" className={navLink}>
          Work
        </a>
        <a href="/about" className={navLink}>
          About
        </a>
      </nav>
    </section>
  )
}
