import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'

type Project = (typeof projects)[number]
type Link = { label: string; url: string }

const h2 = css({
  fontFamily: 'display',
  fontWeight: 'bold',
  textStyle: 'xl',
  color: 'text',
  marginTop: '6',
  marginBottom: '4',
})

const pills = css({ listStyle: 'none', display: 'flex', flexWrap: 'wrap', gap: '8px' })

const pill = css({
  minHeight: '36px',
  display: 'inline-flex',
  alignItems: 'center',
  paddingInline: '12px',
  border: '2px solid',
  borderColor: 'border',
  fontSize: '14px',
  fontWeight: 'bold',
  color: 'text',
})

const links = css({ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '6' })

const link = css({
  minHeight: '44px',
  display: 'inline-flex',
  alignItems: 'center',
  paddingInline: '16px',
  border: '2px solid',
  borderColor: 'borderStrong',
  fontSize: '14px',
  fontWeight: 'bold',
  color: 'text',
  _hover: { color: 'accent', borderColor: 'accent' },
})

function LinkRow({ project }: { project: Project }) {
  const list = [
    { label: 'Visit the live site', url: project.liveUrl },
    { label: 'Source on GitHub', url: project.githubUrl },
    { label: 'Open the project', url: project.externalUrl },
  ].filter((l): l is Link => typeof l.url === 'string' && l.url !== '')
  if (list.length === 0) return null
  return (
    <div className={links}>
      {list.map((l) => (
        <a key={l.label} href={l.url} className={link}>
          {l.label}
        </a>
      ))}
    </div>
  )
}

export function CaseFacts({ project }: { project: Project }) {
  const stack = project.stack ?? []
  return (
    <section>
      {stack.length > 0 && <h2 className={h2}>Stack</h2>}
      <ul className={pills}>
        {stack.map((s) => (
          <li key={s} className={pill}>
            {s}
          </li>
        ))}
      </ul>
      <LinkRow project={project} />
    </section>
  )
}
