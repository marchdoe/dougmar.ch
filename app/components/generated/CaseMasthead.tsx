import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'
import { ClientMarks } from './ClientMarks'

type Project = (typeof projects)[number] & { timeline?: string; status?: string }

function metaRows(p: Project) {
  return [
    { label: 'Type', value: p.type },
    { label: 'Year', value: String(p.year) },
    { label: 'Role', value: p.role ?? '' },
    { label: 'Timeline', value: p.timeline ?? '' },
    { label: 'Status', value: p.status ?? '' },
  ].filter((row) => row.value !== '')
}

export function CaseMasthead({ project }: { project: (typeof projects)[number] }) {
  const rows = metaRows(project)
  return (
    <section>
      <div
        className={css({
          display: 'flex',
          flexDirection: 'column',
          gap: '24px',
          lg: {
            display: 'grid',
            gridTemplateColumns: '1fr minmax(220px, 300px)',
            columnGap: '40px',
            alignItems: 'end',
          },
        })}
      >
        <h1
          className={css({
            fontFamily: 'display',
            fontWeight: 'normal',
            textTransform: 'uppercase',
            textAlign: 'left',
            fontSize: 'clamp(48px, 6vw, 96px)',
            lineHeight: '0.84',
            letterSpacing: '0.005em',
            color: 'text',
          })}
        >
          {project.title}
        </h1>
        <div>
          {rows.map((row) => (
            <div
              key={row.label}
              className={css({
                display: 'flex',
                justifyContent: 'space-between',
                gap: '16px',
                borderTopWidth: '1px',
                borderTopStyle: 'solid',
                borderTopColor: 'border',
                paddingBlock: '8px',
              })}
            >
              <span
                className={css({
                  fontSize: '12px',
                  fontWeight: 'bold',
                  textTransform: 'uppercase',
                  letterSpacing: '0.14em',
                  color: 'accent',
                })}
              >
                {row.label}
              </span>
              <span
                className={css({
                  fontSize: '15px',
                  color: 'text',
                  textAlign: 'right',
                  fontVariantNumeric: 'tabular-nums',
                })}
              >
                {row.value}
              </span>
            </div>
          ))}
        </div>
      </div>
      <ClientMarks clients={project.clients ?? []} />
    </section>
  )
}
