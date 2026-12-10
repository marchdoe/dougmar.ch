import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'
import { NavRow } from './NavRow'

type Project = (typeof projects)[number]

function field(project: Project, key: string): string {
  const value = (project as unknown as Record<string, unknown>)[key]
  return typeof value === 'string' ? value : ''
}

function metaRows(project: Project): [string, string][] {
  const clients = (project.clients ?? []).map((c) => c.name).join(', ')
  const rows: [string, string][] = [
    ['Year', String(project.year)],
    ['Type', String(project.type)],
    ['Role', field(project, 'role')],
    ['Timeline', field(project, 'timeline')],
    ['Status', field(project, 'status')],
    ['Clients', clients],
  ]
  return rows.filter((r) => r[1].length > 0)
}

export function WorkHero({ project }: { project: Project }) {
  return (
    <section
      className={css({
        display: 'grid',
        gridTemplateColumns: { base: '1fr', lg: 'minmax(0, 1fr) 340px' },
        columnGap: '48px',
        rowGap: '32px',
        alignItems: 'end',
        paddingTop: '40px',
        paddingBottom: '48px',
        paddingInline: 'clamp(24px, 6vw, 112px)',
        bg: 'bg',
      })}
    >
      <div>
        <div
          className={css({
            textStyle: '2xs',
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: 'accent',
            fontWeight: 'semibold',
            marginBottom: '12px',
          })}
        >
          Case study
        </div>
        <h1
          className={css({
            fontFamily: 'display',
            fontStyle: 'italic',
            fontWeight: 'light',
            fontSize: { base: '3xl', md: 'hero' },
            lineHeight: '0.92',
            letterSpacing: '-0.02em',
            color: 'text',
            animation: 'settle 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
            animationDelay: '0ms',
          })}
        >
          {project.title}
        </h1>
        <NavRow />
      </div>
      <div>
        {metaRows(project).map(([label, value]) => (
          <div
            key={label}
            className={css({
              display: 'grid',
              gridTemplateColumns: '110px minmax(0, 1fr)',
              columnGap: '16px',
              paddingBlock: '10px',
              borderTopWidth: '1px',
              borderTopStyle: 'solid',
              borderTopColor: 'border',
            })}
          >
            <span
              className={css({
                textStyle: '2xs',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'textFaint',
              })}
            >
              {label}
            </span>
            <span className={css({ textStyle: 'sm', color: 'text' })}>{value}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
