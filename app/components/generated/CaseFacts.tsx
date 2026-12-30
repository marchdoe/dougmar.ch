import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'
import { Rail } from './Rail'

type Project = (typeof projects)[number]

export function CaseFacts({ project }: { project: Project }) {
  const facts = [
    { label: 'Type', value: project.type },
    { label: 'Year', value: String(project.year) },
    { label: 'Role', value: project.role },
    { label: 'Timeline', value: project.timeline },
    { label: 'Status', value: project.status },
  ].filter((fact) => fact.value)

  return (
    <Rail>
      <dl
        className={css({
          display: 'grid',
          gridTemplateColumns: {
            base: 'minmax(0, 1fr)',
            sm: 'repeat(3, minmax(0, 1fr))',
            xl: 'repeat(5, minmax(0, 1fr))',
          },
          columnGap: '32px',
          rowGap: '16px',
          paddingBottom: { base: '40px', xl: '64px' },
        })}
      >
        {facts.map((fact) => (
          <div key={fact.label}>
            <dt
              className={css({
                fontSize: { base: '14px', xl: '16px' },
                fontWeight: '600',
                lineHeight: '1.35',
                color: 'textMuted',
              })}
            >
              {fact.label}
            </dt>
            <dd className={css({ fontSize: '18px', fontWeight: '600', lineHeight: '1.4' })}>
              {fact.value}
            </dd>
          </div>
        ))}
      </dl>
    </Rail>
  )
}
