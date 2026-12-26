import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'

type Project = (typeof projects)[number]

const panel = css({
  gridColumn: { xl: '2' },
  gridRow: { xl: '1' },
  alignSelf: 'start',
  position: { base: 'static', xl: 'sticky' },
  top: { xl: '32px' },
  bg: 'surface',
  color: 'text',
  borderRadius: 'md',
  padding: { base: '24px', xl: '32px' },
})

const list = css({
  margin: '0',
  display: 'flex',
  flexDirection: 'column',
  gap: '20px',
})

const label = css({
  fontSize: '14px',
  lineHeight: '1.3',
  fontWeight: '500',
  color: 'textFaint',
})

const value = css({
  margin: '0',
  marginTop: '4px',
  fontSize: '18px',
  lineHeight: '1.45',
})

const visit = css({
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: '44px',
  marginTop: '16px',
  fontSize: '18px',
  fontWeight: '500',
  textDecoration: 'underline',
  textDecorationColor: 'accent',
  textDecorationThickness: '2px',
  textUnderlineOffset: '5px',
  _hover: { color: 'accent' },
})

function factsFor(project: Project) {
  return [
    { name: 'Role', text: project.role },
    { name: 'Timeline', text: project.timeline },
    { name: 'Status', text: project.status },
    { name: 'Stack', text: project.stack?.join(', ') },
  ].filter((fact) => Boolean(fact.text))
}

export function FactsPanel({ project }: { project: Project }) {
  const facts = factsFor(project)
  const url = project.liveUrl ?? project.externalUrl ?? project.githubUrl
  if (facts.length === 0 && !url) return null
  return (
    <aside className={panel}>
      <dl className={list}>
        {facts.map(({ name, text }) => (
          <div key={name}>
            <dt className={label}>{name}</dt>
            <dd className={value}>{text}</dd>
          </div>
        ))}
      </dl>
      {url ? (
        <a href={url} className={visit}>
          Visit {project.title}
        </a>
      ) : null}
    </aside>
  )
}
