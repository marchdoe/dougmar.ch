import { css } from '../../../styled-system/css'
import { projects } from '../../content/projects'
import { Reveal } from './Reveal'
import { SectionLabel } from './SectionLabel'

const rowLink = css({
  display: 'grid',
  gridTemplateColumns: '1fr auto',
  alignItems: 'baseline',
  gap: '16px',
  paddingBlock: '18px',
  color: 'text',
  borderBottomWidth: '1px',
  borderBottomStyle: 'solid',
  borderBottomColor: 'border',
  _hover: { color: 'text' },
})

const title = css({
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: 'clamp(18px, 2vw, 24px)',
  letterSpacing: '0.01em',
  textTransform: 'uppercase',
  minWidth: '0',
  'a:hover > &': {
    color: 'accent',
    textDecoration: 'underline',
    textUnderlineOffset: '4px',
  },
})

const meta = css({
  fontFamily: 'display',
  fontSize: '2xs',
  letterSpacing: '0.06em',
  textTransform: 'uppercase',
  color: 'textMuted',
  whiteSpace: 'nowrap',
})

export function WorkIndex() {
  return (
    <Reveal label="Work index">
      <SectionLabel>Work · index</SectionLabel>
      <div
        className={css({
          borderTopWidth: '1px',
          borderTopStyle: 'solid',
          borderTopColor: 'borderStrong',
        })}
      >
        {projects.map((p) => (
          <a key={p.slug} href={`/work/${p.slug}`} className={rowLink}>
            <span className={title}>{p.title}</span>
            <span className={meta}>
              {p.type} · {p.year}
            </span>
          </a>
        ))}
      </div>
    </Reveal>
  )
}
