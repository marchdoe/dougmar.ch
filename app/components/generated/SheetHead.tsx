import { css } from '../../../styled-system/css'
import { BrandLockup } from '../BrandLockup'
import { cell, fieldCell, label, labelOnField, markLink, value } from './styles'

type Cell = { label: string; value: string }
type Props = { title: string; sheetLabel: string; cells: Cell[]; compact?: boolean }

const metaBlock = css({
  gridColumn: { base: '1 / -1', md: '5 / 7', xl: '9 / 13' },
  gridRow: { md: '1 / 2' },
  display: 'flex',
  flexWrap: 'wrap',
  gap: '1px',
  bg: 'borderStrong',
  minWidth: '0px',
})

const metaCell = css({
  flexGrow: 1,
  flexBasis: { base: '40%', md: '100%', xl: '40%' },
  minHeight: '76px',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
})

const metaValue = css({ fontSize: { base: 'base', md: 'md' } })

const titleCell = css({
  position: 'relative',
  minWidth: '0px',
  containerType: 'inline-size',
  bg: 'field',
  color: 'fieldInk',
  gridColumn: { base: '1 / -1', md: '1 / 5', xl: '1 / 9' },
  gridRow: { md: '1 / 2' },
  minHeight: { base: '200px', md: '300px', xl: '340px' },
  paddingTop: { base: '12px', md: '16px', xl: '18px' },
  paddingBottom: { base: '18px', md: '22px', xl: '28px' },
  paddingInline: { base: '14px', md: '20px', xl: '28px' },
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
})

const tags = css({ display: 'flex', justifyContent: 'space-between', gap: '12px' })

const heroTitle = css({
  fontFamily: 'display',
  textStyle: 'hero',
  fontStyle: 'italic',
  lineHeight: '0.88',
  letterSpacing: 'tight',
  color: 'fieldInk',
  textAlign: 'left',
  marginTop: { base: '28px', md: '40px' },
})

// Sized off the title cell's own width so the longest single-word part name fits its column.
const partTitle = css({
  fontFamily: 'display',
  fontSize: 'clamp(30px, 11cqi, 128px)',
  fontStyle: 'italic',
  lineHeight: '0.95',
  letterSpacing: 'tight',
  color: 'fieldInk',
  textAlign: 'left',
  marginTop: { base: '28px', md: '40px' },
})

export function SheetHead({ title, sheetLabel, cells, compact }: Props) {
  return (
    <>
      <div className={metaBlock}>
        <div className={`${fieldCell} ${metaCell}`}>
          <span className={labelOnField}>Mark</span>
          <a href="/" aria-label="Home" className={markLink}>
            <BrandLockup variant="mark-only-md" mode="original" />
          </a>
        </div>
        {cells
          .filter((c) => c.value)
          .map((c) => (
            <div key={c.label} className={`${cell} ${metaCell}`}>
              <span className={label}>{c.label}</span>
              <div className={`${value} ${metaValue}`}>{c.value}</div>
            </div>
          ))}
      </div>
      <div className={titleCell}>
        <div className={tags}>
          <span className={labelOnField}>Title</span>
          <span className={labelOnField}>{sheetLabel}</span>
        </div>
        <h1 className={compact ? partTitle : heroTitle}>{title}</h1>
      </div>
    </>
  )
}
