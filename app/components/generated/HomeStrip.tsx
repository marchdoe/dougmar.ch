import { css, cx } from '../../../styled-system/css'
import { ticketList } from './order'
import { StripHead } from './StripHead'
import { lbl, stripItem, stripList } from './styles'
import { TornEdge } from './TornEdge'

type Project = (typeof ticketList)[number]

const words = [
  'None',
  'One',
  'Two',
  'Three',
  'Four',
  'Five',
  'Six',
  'Seven',
  'Eight',
  'Nine',
  'Ten',
  'Eleven',
  'Twelve',
]
const years = ticketList.map((p) => p.year)
const range = `${Math.min(...years)}–${Math.max(...years)}`
const count = words[ticketList.length] ?? String(ticketList.length)

const aClass = css({
  display: 'grid',
  gridTemplateColumns: {
    base: '84px minmax(0, 1fr)',
    md: '150px minmax(0, 1fr)',
    xl: '200px minmax(0, 1fr) 230px',
  },
  minHeight: { base: '96px', xl: '128px' },
})
const sClass = css({
  borderRightWidth: '2px',
  borderRightStyle: 'dashed',
  borderRightColor: 'fieldBorder',
  paddingTop: { base: '14px', md: '18px', xl: '22px' },
  paddingRight: { base: '10px', md: '18px', xl: '24px' },
  paddingBottom: { base: '12px', md: '16px', xl: '20px' },
  paddingLeft: { base: '14px', md: '24px', xl: '32px' },
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  color: 'fieldInkMuted',
})
const yrClass = css({
  fontFamily: 'display',
  fontSize: { base: '28px', md: '40px', xl: '56px' },
  lineHeight: '1',
  color: 'accentAlt',
  fontVariantNumeric: 'lining-nums',
})
const bClass = css({
  minWidth: '0',
  paddingBlock: { base: '14px', md: '20px', xl: '22px' },
  paddingInline: { base: '16px', md: '28px', xl: '40px' },
  display: 'flex',
  flexDirection: { base: 'column', md: 'row' },
  justifyContent: { base: 'center', md: 'space-between' },
  alignItems: { md: 'center' },
  gap: '8px',
})
const nameClass = css({
  fontFamily: 'display',
  fontSize: { base: '32px', md: '48px', xl: '72px' },
  lineHeight: '1',
  letterSpacing: { base: '-0.01em', xl: '-0.015em' },
  'a:hover &': { color: 'accentAlt' },
})
const typeClass = css({
  color: 'fieldInkMuted',
  display: 'flex',
  flexDirection: { base: 'row', md: 'column' },
  alignItems: { md: 'flex-end' },
  textAlign: { md: 'right' },
  gap: { base: '14px', md: '4px' },
})
// #D3C6B3 has no semantic token; fieldBorder is the nearest rule ink on cream.
const admitClass = css({
  display: { base: 'none', xl: 'flex' },
  flexDirection: 'column',
  justifyContent: 'space-between',
  borderLeftWidth: '1px',
  borderLeftStyle: 'solid',
  borderLeftColor: 'fieldBorder',
  paddingTop: '22px',
  paddingRight: '32px',
  paddingBottom: '20px',
  paddingLeft: '28px',
  color: 'fieldInkMuted',
})
const arrClass = css({
  fontFamily: 'display',
  fontSize: '40px',
  lineHeight: '1',
  color: 'accentAlt',
  textTransform: 'none',
  letterSpacing: '0',
  fontWeight: 'normal',
})

function StripItem({ project, n }: { project: Project; n: number }) {
  return (
    <li className={stripItem}>
      <a href={`/work/${project.slug}`} className={aClass}>
        <span className={sClass}>
          <span className={lbl}>No. {String(n).padStart(2, '0')}</span>
          <span className={yrClass}>{project.year}</span>
        </span>
        <span className={bClass}>
          <span className={nameClass}>{project.title}</span>
          <span className={cx(lbl, typeClass)}>
            <span>{project.type}</span>
          </span>
        </span>
        <span className={cx(lbl, admitClass)}>
          <span>Admit one</span>
          <span className={arrClass}>→</span>
        </span>
      </a>
    </li>
  )
}

export function HomeStrip() {
  return (
    <section aria-label="Work">
      <StripHead title={`${count} tickets`} aside={range} />
      <ol className={stripList}>
        {ticketList.map((project, i) => (
          <StripItem key={project.slug} project={project} n={i + 1} />
        ))}
      </ol>
      <TornEdge />
    </section>
  )
}
