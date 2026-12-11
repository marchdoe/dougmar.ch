import { css } from '../../../styled-system/css'
import { experiments, featuredProject, selectedWork } from '../../content/projects'
import { RevealSection } from './RevealSection'
import { SectionHead } from './SectionHead'

const rows = [...(featuredProject ? [featuredProject] : []), ...selectedWork, ...experiments]
type Row = (typeof rows)[number]

function hrefFor(p: Row): string {
  if (p.depth === 'lightweight' && p.externalUrl) return p.externalUrl
  return `/work/${p.slug}`
}

const rowClass = css({
  display: 'grid',
  gridTemplateColumns: { base: 'auto minmax(0, 1fr)', lg: 'auto minmax(0, 1fr) auto' },
  alignItems: 'center',
  columnGap: '16px',
  rowGap: '4px',
  minHeight: '56px',
  paddingBlock: '10px',
  borderTop: '1px solid',
  borderTopColor: 'surface',
  color: 'text',
  _last: { borderBottom: '1px solid', borderBottomColor: 'surface' },
  '&:hover u': { color: 'accentAlt', textDecorationColor: 'accentAlt' },
})

function WorkRow({ p, n }: { p: Row; n: number }) {
  return (
    <a href={hrefFor(p)} className={rowClass}>
      <span
        className={css({ fontFamily: 'display', fontSize: 'sm', color: 'accent', width: '2.2ch' })}
      >
        {String(n).padStart(2, '0')}
      </span>
      <span
        className={css({
          fontFamily: 'display',
          textTransform: 'uppercase',
          fontSize: 'clamp(22px, 4vw, 40px)',
          lineHeight: '1',
          letterSpacing: '-0.01em',
          color: 'text',
        })}
      >
        <u
          className={css({
            textDecoration: 'underline',
            textDecorationColor: 'fieldBorder',
            textUnderlineOffset: '4px',
            textDecorationThickness: '2px',
          })}
        >
          {p.title}
        </u>
      </span>
      <span
        className={css({
          gridColumn: { base: '2', lg: '3' },
          textAlign: { base: 'left', lg: 'right' },
          fontSize: 'xs',
          textTransform: 'uppercase',
          letterSpacing: 'wide',
          color: 'textMuted',
          whiteSpace: 'nowrap',
        })}
      >
        {p.type} ·{' '}
        <span className={css({ color: 'textMuted', fontVariantNumeric: 'tabular-nums' })}>
          {p.year}
        </span>
      </span>
    </a>
  )
}

export function WorkIndex() {
  return (
    <RevealSection tone="alt" label="Work index">
      <SectionHead title="The Work" sub="Selected & experiments" />
      <div className={css({ display: 'flex', flexDirection: 'column' })}>
        {rows.map((p, i) => (
          <WorkRow key={p.slug} p={p} n={i + 1} />
        ))}
      </div>
    </RevealSection>
  )
}
