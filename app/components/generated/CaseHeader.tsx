import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'

type CaseProject = (typeof projects)[number] & { timeline?: string; status?: string }

export function CaseHeader({ project }: { project: CaseProject }) {
  const eyebrow = [project.type, String(project.year)].filter(Boolean).join(', ')
  const meta = [
    { label: 'Role', value: project.role },
    { label: 'Timeline', value: project.timeline },
    { label: 'Status', value: project.status },
    { label: 'Stack', value: project.stack?.join(', ') },
  ].filter((m) => m.value)
  return (
    <header>
      <div
        className={css({
          fontSize: '13px',
          fontWeight: 'bold',
          letterSpacing: '0.09em',
          textTransform: 'uppercase',
          color: 'textMuted',
        })}
      >
        {eyebrow}
      </div>
      <h1
        className={css({
          marginTop: '12px',
          textStyle: '4xl',
          fontSize: { base: '40px', md: '4xl' },
          fontFamily: 'display',
          fontWeight: 'bold',
          fontVariationSettings: "'wdth' 118",
          color: 'text',
          maxWidth: '100%',
        })}
      >
        {project.title}
      </h1>
      <dl
        className={css({
          display: 'grid',
          gridTemplateColumns: {
            base: 'minmax(0, 1fr)',
            md: 'repeat(2, minmax(0, 1fr))',
            xl: 'repeat(4, minmax(0, 1fr))',
          },
          columnGap: '24px',
          marginTop: '32px',
          borderTop: '2px solid',
          borderTopColor: 'borderStrong',
          borderBottom: '2px solid',
          borderBottomColor: 'borderStrong',
        })}
      >
        {meta.map((m) => (
          <div key={m.label} className={css({ paddingBlock: '14px' })}>
            <dt
              className={css({
                fontSize: '13px',
                fontWeight: 'semibold',
                letterSpacing: '0.09em',
                textTransform: 'uppercase',
                color: 'textMuted',
                marginBottom: '4px',
              })}
            >
              {m.label}
            </dt>
            <dd className={css({ fontSize: 'sm', color: 'text' })}>{m.value}</dd>
          </div>
        ))}
      </dl>
    </header>
  )
}
