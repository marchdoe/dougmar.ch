import { css } from '../../../styled-system/css'
import { Cabinet } from './Cabinet'
import type { Project } from './caseFields'
import { ClientMarks } from './ClientMarks'
import { Shelf } from './Shelf'

const chips = css({ display: 'flex', flexWrap: 'wrap', gap: '10px', listStyle: 'none' })
const chip = css({
  fontSize: '14px',
  fontWeight: '600',
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  color: 'text',
  bg: 'bg',
  border: '2px solid',
  borderColor: 'borderStrong',
  paddingBlock: '8px',
  paddingInline: '12px',
})
const links = css({ display: 'flex', flexWrap: 'wrap', rowGap: '8px', columnGap: '28px' })
const link = css({
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: '44px',
  fontSize: '15px',
  fontWeight: '700',
  color: 'accent',
  borderBottom: '2px solid',
  borderBottomColor: 'accent',
})

function StackShelf({ stack }: { stack: string[] }) {
  if (stack.length === 0) return null
  return (
    <Shelf label="Stack">
      <ul className={chips}>
        {stack.map((s) => (
          <li key={s} className={chip}>
            {s}
          </li>
        ))}
      </ul>
    </Shelf>
  )
}

function LinkShelf({ project }: { project: Project }) {
  const raw: [string, string | undefined][] = [
    ['Live project', project.liveUrl],
    ['Source', project.githubUrl],
    ['Project site', project.externalUrl],
  ]
  const items = raw.filter((l): l is [string, string] => typeof l[1] === 'string' && l[1] !== '')
  if (items.length === 0) return null
  return (
    <Shelf label="Links">
      <div className={links}>
        {items.map(([label, url]) => (
          <a key={label} href={url} className={link}>
            {label}
          </a>
        ))}
      </div>
    </Shelf>
  )
}

export function CaseAside({ project }: { project: Project }) {
  return (
    <Cabinet closed>
      <StackShelf stack={project.stack ?? []} />
      <ClientMarks project={project} />
      <LinkShelf project={project} />
    </Cabinet>
  )
}
