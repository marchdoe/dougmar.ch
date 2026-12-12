import { css } from '../../../styled-system/css'

type Entry = { year: string; role: string; company: string; description: string }

const table = css({
  gridColumn: '1 / -1',
  listStyle: 'none',
  margin: '0px',
  padding: '0px',
  bg: 'borderStrong',
  display: 'grid',
  gap: '1px',
  minWidth: '0px',
})

const grid = {
  base: '1fr',
  md: '160px minmax(0, 1fr) minmax(0, 1fr)',
  xl: '200px minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1fr)',
}

const colheads = css({
  display: { base: 'none', md: 'grid' },
  gridTemplateColumns: {
    md: '160px minmax(0, 1fr) minmax(0, 1fr)',
    xl: '200px minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1fr)',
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

const noteHead = css({
  display: { base: 'none', xl: 'block' },
  fontFamily: 'display',
  fontWeight: 'semibold',
  fontSize: '2xs',
  letterSpacing: 'wider',
  textTransform: 'uppercase',
  color: 'textFaint',
})

const row = css({
  bg: 'bg',
  color: 'text',
  display: 'grid',
  gridTemplateColumns: {
    base: '1fr',
    md: '160px minmax(0, 1fr) minmax(0, 1fr)',
    xl: '200px minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1fr)',
  },
  columnGap: '12px',
  rowGap: '6px',
  alignItems: 'center',
  paddingBlock: '14px',
  paddingInline: { base: '14px', md: '20px', xl: '28px' },
  minHeight: '76px',
})

const years = css({
  justifySelf: 'start',
  border: '2px solid',
  borderColor: 'borderStrong',
  borderRadius: 'full',
  paddingInline: '12px',
  paddingBlock: '4px',
  fontFamily: 'display',
  fontWeight: 'semibold',
  fontSize: 'sm',
  fontVariantNumeric: 'tabular-nums',
  whiteSpace: 'nowrap',
})

const role = css({
  fontFamily: 'display',
  fontWeight: 'semibold',
  fontStyle: 'italic',
  fontSize: { base: 'base', md: 'md' },
  lineHeight: '1.2',
})

const company = css({
  fontFamily: 'body',
  fontSize: { base: 'base', md: 'md' },
  lineHeight: '1.3',
  color: 'textMuted',
})

const note = css({
  gridColumn: { md: '2 / -1', xl: 'auto' },
  fontFamily: 'body',
  fontSize: 'sm',
  lineHeight: '1.5',
  color: 'textMuted',
  maxWidth: '48ch',
})

function RevisionRow({ entry }: { entry: Entry }) {
  return (
    <li className={row}>
      <span className={years}>{entry.year}</span>
      <span className={role}>{entry.role}</span>
      <span className={company}>{entry.company}</span>
      {entry.description ? <p className={note}>{entry.description}</p> : null}
    </li>
  )
}

export function RevisionTable({ entries }: { entries: Entry[] }) {
  return (
    <ol className={table} data-columns={grid.base}>
      <li aria-hidden="true" className={colheads}>
        <span className={colhead}>Years</span>
        <span className={colhead}>Role</span>
        <span className={colhead}>Company</span>
        <span className={noteHead}>Note</span>
      </li>
      {entries.map((e) => (
        <RevisionRow key={`${e.year}-${e.company}-${e.role}`} entry={e} />
      ))}
    </ol>
  )
}
