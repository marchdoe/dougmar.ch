import { css, cx } from '../../../styled-system/css'
import { type Ground, groundClass } from './grounds'
import { MonthHead } from './MonthHead'
import type { Month } from './months'
import { NavSheet } from './NavSheet'
import { ProjectMonthGrid } from './ProjectMonthGrid'

const row = css({
  display: 'grid',
  gridTemplateColumns: {
    base: 'minmax(0, 1fr)',
    md: '200px minmax(0, 1fr)',
    xl: 'minmax(0, 3fr) minmax(0, 9fr)',
  },
})

const sheet = css({
  minWidth: '0',
  display: 'grid',
  gridTemplateColumns: { base: 'minmax(0, 1fr)', xl: 'minmax(0, 1.6fr) minmax(0, 1fr)' },
  columnGap: '40px',
  rowGap: '24px',
  paddingTop: { base: '24px', md: '28px', xl: '32px' },
  paddingBottom: { base: '28px', xl: '36px' },
  paddingInline: { base: '16px', md: '28px', xl: '40px' },
})

const words = css({
  minWidth: '0',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  gap: '20px',
})

// The 5xl register, capped so the longest title fits its column at each width.
const heading = css({
  fontFamily: 'display',
  fontWeight: 'normal',
  textTransform: 'uppercase',
  fontSize: {
    base: 'min(100px, calc(24.6vw - 8px))',
    md: 'min(132px, 13vw)',
    xl: 'min(132px, 9.2vw)',
  },
  lineHeight: '0.82',
  paddingTop: '4px',
  marginLeft: { base: '-2px', xl: '-4px' },
})

const noteText = css({
  fontSize: { base: '17px', md: '20px' },
  lineHeight: '1.3',
  fontWeight: '600',
  marginTop: { base: '8px', md: '14px' },
})

type TitleSheetProps = {
  month: Month
  ground: Ground
  title: string
  meta: string
  note: string
  circled?: number
}

export function TitleSheet({ month, ground, title, meta, note, circled }: TitleSheetProps) {
  return (
    <header className={row}>
      <NavSheet />
      <div className={cx(sheet, groundClass[ground])}>
        <div className={words}>
          <MonthHead name={month.name} meta={meta} field={ground === 'field'} />
          <div>
            <h1 className={heading}>{title}</h1>
            <p className={noteText}>{note}</p>
          </div>
        </div>
        <ProjectMonthGrid month={month} ground={ground} circled={circled} />
      </div>
    </header>
  )
}
