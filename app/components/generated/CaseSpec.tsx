import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'
import { SpecList } from './SpecList'

type Project = (typeof projects)[number]
type Link = { label: string; href: string }

function field(p: object, key: string): string {
  const v: unknown = Reflect.get(p, key)
  return typeof v === 'string' ? v : ''
}

const linkCls = css({
  minHeight: '44px',
  display: 'inline-flex',
  alignItems: 'center',
  paddingInline: '16px',
  border: '1.5px solid',
  borderColor: 'borderStrong',
  textDecoration: 'none',
  fontWeight: 'bold',
  fontSize: '15px',
  color: 'text',
  _hover: { bg: 'accent', borderColor: 'accent', color: 'accentText' },
})

export function CaseSpec({ project }: { project: Project }) {
  const rows = [
    { label: 'Role', value: project.role ?? '' },
    { label: 'Timeline', value: field(project, 'timeline') },
    { label: 'Status', value: field(project, 'status') },
    { label: 'Type', value: project.type },
    { label: 'Year', value: String(project.year) },
    { label: 'Stack', value: (project.stack ?? []).join(', ') },
  ].filter((r) => r.value !== '')
  const links = [
    { label: 'Live site', href: project.liveUrl },
    { label: 'Visit', href: project.externalUrl },
    { label: 'Code', href: project.githubUrl },
  ].filter((l): l is Link => typeof l.href === 'string' && l.href !== '')
  return (
    <div>
      <SpecList rows={rows} />
      <div className={css({ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '20px' })}>
        {links.map((l) => (
          <a key={l.label} href={l.href} className={linkCls}>
            {l.label}
          </a>
        ))}
      </div>
    </div>
  )
}
