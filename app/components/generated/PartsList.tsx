import { css } from '../../../styled-system/css'
import { PartRow } from './PartRow'
import { parts } from './parts'

const head = css({
  bg: 'bg',
  color: 'text',
  minWidth: '0px',
  gridColumn: '1 / -1',
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'space-between',
  alignItems: 'baseline',
  gap: '12px',
  paddingTop: { base: '34px', xl: '48px' },
  paddingBottom: { base: '12px', xl: '14px' },
  paddingInline: { base: '14px', xl: '28px' },
})

const title = css({
  fontFamily: 'display',
  fontStyle: 'normal',
  textStyle: 'xl',
  lineHeight: '1',
  letterSpacing: 'tight',
  textTransform: 'uppercase',
  color: 'text',
})

const count = css({
  fontFamily: 'display',
  fontWeight: 'semibold',
  fontSize: 'sm',
  color: 'textMuted',
})

const list = css({
  gridColumn: '1 / -1',
  listStyle: 'none',
  margin: '0px',
  padding: '0px',
  bg: 'borderStrong',
  display: 'grid',
  gap: '1px',
  minWidth: '0px',
})

const colheads = css({
  display: { base: 'none', md: 'grid' },
  gridTemplateColumns: {
    md: '56px minmax(0, 1fr) 160px 90px',
    xl: '72px minmax(0, 1fr) 220px 120px',
  },
  columnGap: '12px',
  paddingBlock: { md: '10px', xl: '12px' },
  paddingInline: { md: '20px', xl: '28px' },
  bg: 'bg',
})

const colhead = css({
  fontFamily: 'display',
  fontWeight: 'semibold',
  fontSize: '2xs',
  letterSpacing: 'wider',
  textTransform: 'uppercase',
  color: 'textFaint',
})

const colheadEnd = css({
  fontFamily: 'display',
  fontWeight: 'semibold',
  fontSize: '2xs',
  letterSpacing: 'wider',
  textTransform: 'uppercase',
  color: 'textFaint',
  textAlign: 'right',
})

const years = parts.map((p) => p.year)

export function PartsList() {
  return (
    <>
      <div className={head}>
        <h2 className={title}>Parts list</h2>
        <span className={count}>
          {parts.length} items · {Math.min(...years)}–{Math.max(...years)}
        </span>
      </div>
      <ol className={list}>
        <li aria-hidden="true" className={colheads}>
          <span className={colhead}>Item</span>
          <span className={colhead}>Part</span>
          <span className={colhead}>Type</span>
          <span className={colheadEnd}>Year</span>
        </li>
        {parts.map((p, i) => (
          <PartRow key={p.slug} n={i + 1} project={p} lead={i === 0} />
        ))}
      </ol>
    </>
  )
}
