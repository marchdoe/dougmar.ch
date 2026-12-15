import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'

type Project = (typeof projects)[number]

const panel = css({
  bg: 'surface',
  alignSelf: 'start',
  padding: { base: '24px', xl: '36px' },
})

const facts = css({
  display: 'grid',
  gridTemplateColumns: { base: 'minmax(0, 1fr)', xl: 'minmax(0, 1fr) minmax(0, 1fr)' },
  columnGap: '32px',
  rowGap: '20px',
})

const label = css({
  fontSize: '15px',
  lineHeight: '1.3',
  fontWeight: '600',
  color: 'textMuted',
})

const value = css({ marginTop: '2px', fontSize: '18px', lineHeight: '1.4', fontWeight: '500' })

const stackList = css({
  marginTop: '6px',
  display: 'grid',
  gridTemplateColumns: { base: 'minmax(0, 1fr)', xl: 'minmax(0, 1fr) minmax(0, 1fr)' },
  columnGap: '32px',
  rowGap: '4px',
  fontSize: '16px',
  lineHeight: '1.4',
})

function StackList({ stack }: { stack: string[] }) {
  return (
    <div className={css({ marginTop: '28px' })}>
      <h2 className={label}>Stack</h2>
      <ul className={stackList}>
        {stack.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  )
}

export function CaseFacts({ project }: { project: Project }) {
  const rows = [
    { name: 'Type', detail: project.type },
    { name: 'Year', detail: String(project.year) },
    { name: 'Role', detail: project.role },
    { name: 'Timeline', detail: project.timeline },
    { name: 'Status', detail: project.status },
  ].filter((row) => row.detail)

  return (
    <aside aria-label="Project details" className={panel}>
      <dl className={facts}>
        {rows.map((row) => (
          <div key={row.name}>
            <dt className={label}>{row.name}</dt>
            <dd className={value}>{row.detail}</dd>
          </div>
        ))}
      </dl>
      {project.stack?.length ? <StackList stack={project.stack} /> : null}
    </aside>
  )
}
