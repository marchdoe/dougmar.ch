import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'
import { CaseMeta } from './CaseMeta'
import { YearScale } from './YearScale'

type Project = (typeof projects)[number]

export function CaseHeader({ project }: { project: Project }) {
  return (
    <section
      className={css({
        bg: 'bg',
        color: 'text',
        paddingInline: { base: '20px', sm: '40px', lg: '64px' },
        paddingBottom: { base: '48px', lg: '72px' },
      })}
    >
      <h1
        className={css({
          fontFamily: 'display',
          textStyle: '4xl',
          fontSize: { base: '44px', sm: '4xl' },
          fontWeight: 'light',
          marginTop: '36px',
          animation: 'rise 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
          animationDelay: '0ms',
        })}
      >
        {project.title}
      </h1>
      <div
        className={css({
          display: 'flex',
          flexWrap: 'wrap',
          columnGap: '20px',
          rowGap: '4px',
          marginTop: '18px',
          fontSize: '14px',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          fontWeight: '600',
          color: 'textMuted',
          animation: 'rise 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
          animationDelay: '80ms',
        })}
      >
        <span>{project.type}</span>
        <span>{project.year}</span>
      </div>
      <CaseMeta project={project} />
      <YearScale
        from={2008}
        to={2026}
        marks={[project.year]}
        labels
        tone="ground"
        className={css({ marginTop: { base: '32px', lg: '48px' } })}
      />
    </section>
  )
}
