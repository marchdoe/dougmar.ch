import { css } from '../../../styled-system/css'
import type { Project } from './caseFields'
import { MiniShape } from './MiniShape'

const grid = css({
  display: 'grid',
  gridTemplateColumns: {
    base: 'minmax(0, 1fr)',
    md: 'repeat(2, minmax(0, 1fr))',
    xl: 'repeat(4, minmax(0, 1fr))',
  },
  rowGap: '14px',
  columnGap: '24px',
  listStyle: 'none',
})

const item = css({ display: 'flex', flexDirection: 'column', alignItems: 'center' })
const link = css({
  display: 'block',
  width: '100%',
  maxWidth: '300px',
  _hover: {
    '& .t': {
      textDecoration: 'underline',
      textDecorationThickness: '3px',
      textUnderlineOffset: '5px',
    },
  },
})
const mini = css({ position: 'relative', width: '100%', aspectRatio: '300/150' })
const lbl = css({
  position: 'absolute',
  inset: '0',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  paddingTop: '18px',
  color: 'fieldInk',
  textAlign: 'center',
})
const t = css({
  fontFamily: 'display',
  fontSize: '30px',
  lineHeight: '1.05',
  letterSpacing: '0.01em',
})
const m = css({
  fontSize: '14px',
  fontWeight: '600',
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  color: 'fieldInkMuted',
  marginTop: '4px',
})
const tee = css({
  width: '64px',
  height: '14px',
  bg: 'accentAlt',
  clipPath: 'polygon(0 0, 100% 0, 80% 100%, 20% 100%)',
  marginTop: '-4px',
})

function MiniBall({ project }: { project: Project }) {
  return (
    <li className={item}>
      <a href={`/work/${project.slug}`} className={link}>
        <div className={mini}>
          <MiniShape />
          <div className={lbl}>
            <span className={`t ${t}`}>{project.title}</span>
            <span className={m}>
              {project.type} · {project.year}
            </span>
          </div>
        </div>
      </a>
      <div className={tee} aria-hidden="true" />
    </li>
  )
}

export function BallGrid({ items }: { items: Project[] }) {
  return (
    <ul className={grid}>
      {items.map((p) => (
        <MiniBall key={p.slug} project={p} />
      ))}
    </ul>
  )
}
