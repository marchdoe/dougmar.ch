import { css } from '../../../styled-system/css'
import { field } from './projectFields'
import type { Project } from './projectFields'

export function WorkHeader({ project }: { project: Project }) {
  const meta = [
    ['Year', String(project.year)],
    ['Type', project.type],
    ['Role', field(project, 'role')],
    ['Timeline', field(project, 'timeline')],
    ['Status', field(project, 'status')],
  ].filter(([, v]) => Boolean(v))
  return (
    <section
      aria-labelledby="work-title"
      className={css({
        bg: 'field',
        color: 'fieldInk',
        marginTop: '40px',
        paddingBlock: '48px',
        paddingInline: { base: '7vw', lg: '6vw' },
        display: 'grid',
        gridTemplateColumns: { base: '1fr', lg: '1fr 280px' },
        alignItems: { lg: 'end' },
        gap: '32px',
      })}
    >
      <h1
        id="work-title"
        className={css({
          fontFamily: 'display',
          fontWeight: 'bold',
          fontSize: 'clamp(36px, 8vw, 120px)',
          lineHeight: '0.9',
          letterSpacing: '-0.01em',
          textTransform: 'uppercase',
          color: 'fieldInk',
          minWidth: '0',
          animation: 'settle 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
          animationDelay: '0ms',
        })}
      >
        {project.title}
      </h1>
      <div
        className={css({
          display: 'grid',
          gridTemplateColumns: '96px 1fr',
          rowGap: '8px',
          columnGap: '16px',
        })}
      >
        {meta.map(([k, v]) => (
          <div key={k} className={css({ display: 'contents' })}>
            <span
              className={css({
                fontFamily: 'display',
                fontSize: '2xs',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'fieldInkMuted',
              })}
            >
              {k}
            </span>
            <span
              className={css({
                fontFamily: 'display',
                fontSize: 'sm',
                fontWeight: 'bold',
                color: 'fieldInk',
              })}
            >
              {v}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
