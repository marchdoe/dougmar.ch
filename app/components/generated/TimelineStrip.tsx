import { css, cx } from '../../../styled-system/css'
import { education, timeline } from '../../content/timeline'
import { StripHead } from './StripHead'
import { lbl, stripItem, stripList } from './styles'
import { TornEdge } from './TornEdge'

type Entry = (typeof timeline)[number]

const rowGrid = css({
  display: 'grid',
  gridTemplateColumns: {
    base: 'minmax(0, 1fr)',
    md: '180px minmax(0, 1fr)',
    xl: '220px minmax(0, 1fr)',
  },
  minHeight: { md: '96px' },
})
const yearCol = css({
  paddingTop: { base: '14px', md: '18px' },
  paddingBottom: { base: '0', md: '16px' },
  paddingLeft: { base: '16px', md: '24px' },
  paddingRight: '16px',
  borderRightWidth: { base: '0', md: '2px' },
  borderRightStyle: 'dashed',
  borderRightColor: 'fieldBorder',
  minWidth: '0',
})
const yearText = css({
  fontFamily: 'display',
  fontSize: { base: '20px', md: '40px' },
  lineHeight: '1',
  color: 'accentAlt',
  fontVariantNumeric: 'lining-nums',
})
const bodyCol = css({
  minWidth: '0',
  paddingTop: { base: '8px', md: '18px' },
  paddingBottom: { base: '16px', md: '18px' },
  paddingInline: { base: '16px', md: '28px' },
  display: 'flex',
  flexDirection: 'column',
  gap: '6px',
})
const roleText = css({
  fontFamily: 'display',
  fontSize: { base: 'base', md: '2xl' },
  lineHeight: '1.1',
  color: 'fieldInk',
})
const subText = css({ color: 'fieldInkMuted' })
const descText = css({ fontSize: '15px', lineHeight: '1.55', maxWidth: '60ch', color: 'fieldInk' })

function TimelineRow({ entry }: { entry: Entry }) {
  return (
    <li className={stripItem}>
      <div className={rowGrid}>
        <div className={yearCol}>
          <span className={yearText}>{entry.year}</span>
        </div>
        <div className={bodyCol}>
          <span className={roleText}>{entry.role}</span>
          <span className={cx(lbl, subText)}>{entry.company}</span>
          {entry.description ? <p className={descText}>{entry.description}</p> : null}
        </div>
      </div>
    </li>
  )
}

function EducationRow() {
  return (
    <li className={stripItem}>
      <div className={rowGrid}>
        <div className={yearCol}>
          <span className={education.years ? yearText : lbl}>{education.years || 'Education'}</span>
        </div>
        <div className={bodyCol}>
          <span className={roleText}>{education.school}</span>
          <span className={cx(lbl, subText)}>{education.degree}</span>
          <span className={cx(lbl, subText)}>{education.concentration}</span>
        </div>
      </div>
    </li>
  )
}

export function TimelineStrip() {
  return (
    <section aria-label="Experience">
      <StripHead title="Experience" aside={`${timeline.length} roles`} />
      <ol className={stripList}>
        {timeline.map((entry) => (
          <TimelineRow key={`${entry.year}-${entry.company}-${entry.role}`} entry={entry} />
        ))}
        <EducationRow />
      </ol>
      <TornEdge />
    </section>
  )
}
