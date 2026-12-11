import type { projects } from '../../content/projects'
import { css } from '../../../styled-system/css'

type Project = (typeof projects)[number]

const FIELDS = [
  ['Type', 'type'],
  ['Year', 'year'],
  ['Role', 'role'],
  ['Timeline', 'timeline'],
  ['Status', 'status'],
] as const

function fieldText(p: object, key: string): string {
  const v = (p as Record<string, unknown>)[key]
  if (typeof v === 'string') return v
  return typeof v === 'number' ? String(v) : ''
}

export function CasePlate({ project }: { project: Project }) {
  const clients = (project.clients ?? []).map((c) => c.name).join(', ')
  const rows = [
    ...FIELDS.map(([label, key]) => ({ label: label as string, value: fieldText(project, key) })),
    { label: 'Clients', value: clients },
  ].filter((r) => r.value !== '')
  return (
    <dl
      className={css({
        boxSizing: 'border-box',
        minWidth: '0',
        width: '100%',
        margin: '0',
        bg: 'field',
        border: '2px solid',
        borderColor: 'fieldBorder',
        borderRadius: 'md',
        paddingTop: '22px',
        paddingInline: { base: '18px', sm: '24px' },
        paddingBottom: '20px',
        color: 'fieldInk',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        maxWidth: '420px',
      })}
    >
      {rows.map((r) => (
        <div key={r.label} className={css({ minWidth: '0' })}>
          {/* fieldInkMuted measured under 4.5:1 on field, so labels take fieldInk */}
          <dt
            className={css({
              fontSize: 'xs',
              fontWeight: 'bold',
              textTransform: 'uppercase',
              letterSpacing: 'widest',
              color: 'fieldInk',
            })}
          >
            {r.label}
          </dt>
          <dd
            className={css({
              margin: '0',
              fontSize: 'base',
              color: 'fieldInk',
              overflowWrap: 'break-word',
            })}
          >
            {r.value}
          </dd>
        </div>
      ))}
    </dl>
  )
}
