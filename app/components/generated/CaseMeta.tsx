import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'

type Project = (typeof projects)[number]

function field(source: unknown, key: string): string {
  if (typeof source !== 'object' || source === null) return ''
  const value = (source as Record<string, unknown>)[key]
  return typeof value === 'string' ? value : ''
}

export function CaseMeta({ project }: { project: Project }) {
  const rows = [
    { k: 'Role', v: field(project, 'role') },
    { k: 'Timeline', v: field(project, 'timeline') },
    { k: 'Status', v: field(project, 'status') },
  ].filter((r) => r.v !== '')
  return (
    <dl
      className={css({
        display: 'grid',
        gridTemplateColumns: { base: '1fr', sm: 'repeat(3, minmax(0, 1fr))' },
        rowGap: '14px',
        columnGap: '24px',
        marginTop: { base: '28px', lg: '40px' },
        maxWidth: '960px',
      })}
    >
      {rows.map((r) => (
        <div key={r.k}>
          <dt
            className={css({
              fontSize: '12px',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'textFaint',
              fontWeight: '600',
            })}
          >
            {r.k}
          </dt>
          <dd className={css({ fontSize: '16px', lineHeight: '1.4', color: 'text' })}>{r.v}</dd>
        </div>
      ))}
    </dl>
  )
}
