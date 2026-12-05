import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'

type Project = (typeof projects)[number]

function textField(p: Project, key: string): string {
  const value = (p as unknown as Record<string, unknown>)[key]
  return typeof value === 'string' ? value : ''
}

export function CaseHero({ project }: { project: Project }) {
  const meta = [
    { label: 'Type', value: project.type },
    { label: 'Year', value: String(project.year) },
    { label: 'Role', value: project.role ?? '' },
    { label: 'Timeline', value: textField(project, 'timeline') },
    { label: 'Status', value: textField(project, 'status') },
  ].filter((row) => row.value !== '')
  return (
    <section
      className={css({
        bg: 'field',
        color: 'fieldInk',
        display: 'grid',
        gridTemplateColumns: { base: '1fr', lg: '1fr auto' },
        alignItems: 'end',
        columnGap: '48px',
        rowGap: '28px',
        paddingTop: { base: '34px', md: '48px' },
        paddingBottom: { base: '40px', md: '64px' },
        paddingInline: { base: '24px', md: '5vw' },
      })}
    >
      <div>
        <div
          className={css({
            fontWeight: 'bold',
            fontSize: '12px',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'fieldInkMuted',
            marginBottom: '16px',
          })}
        >
          Case study
        </div>
        <h1
          className={css({
            fontFamily: 'display',
            fontWeight: 'bold',
            fontSize: 'clamp(28px, 6vw, 112px)',
            lineHeight: '0.98',
            textTransform: 'uppercase',
            letterSpacing: '0.004em',
            color: 'fieldInk',
          })}
        >
          {project.title}
        </h1>
      </div>
      <div
        className={css({
          display: 'grid',
          gridTemplateColumns: '1fr',
          rowGap: '10px',
          minWidth: { lg: '240px' },
        })}
      >
        {meta.map((row) => (
          <div
            key={row.label}
            className={css({
              display: 'flex',
              flexDirection: 'column',
              gap: '2px',
              paddingTop: '8px',
              borderTopWidth: '1px',
              borderTopStyle: 'solid',
              borderTopColor: 'fieldBorder',
            })}
          >
            <span
              className={css({
                fontSize: '12px',
                fontWeight: 'bold',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'fieldInkMuted',
              })}
            >
              {row.label}
            </span>
            <span className={css({ fontSize: '15px', fontWeight: 'bold', color: 'fieldInk' })}>
              {row.value}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
