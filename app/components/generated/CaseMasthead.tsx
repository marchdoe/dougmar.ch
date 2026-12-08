import { css } from '../../../styled-system/css'
import type { Project } from '../../content/projects'
import { projectText } from './projectText'
import { SignalStamp } from './SignalStamp'

function mastheadStamps(p: Project) {
  return [
    { label: 'Year', value: String(p.year) },
    { label: 'Role', value: p.role ?? '' },
    { label: 'Timeline', value: projectText(p, 'timeline') },
    { label: 'Status', value: projectText(p, 'status') },
    { label: 'Clients', value: (p.clients ?? []).map((c) => c.name).join(', ') },
  ].filter((s) => s.value !== '')
}

export function CaseMasthead({ project }: { project: Project }) {
  return (
    <section
      className={css({
        bg: 'bg',
        paddingInline: { base: '4', md: '6', xl: '8' },
        paddingTop: { base: '4', md: '5' },
        paddingBottom: { base: '6', md: '7' },
      })}
    >
      <span
        className={css({
          display: 'block',
          fontWeight: 'bold',
          textTransform: 'uppercase',
          textStyle: 'xs',
          letterSpacing: 'widest',
          color: 'textMuted',
          marginBottom: '3',
        })}
      >
        {project.type}
      </span>
      <h1
        className={css({
          fontFamily: 'display',
          fontWeight: 'bold',
          textStyle: { base: '3xl', lg: 'hero' },
          lineHeight: 'tight',
          color: 'text',
          animation: 'rise 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
          animationDelay: '0ms',
        })}
      >
        {project.title}
      </h1>
      <div
        className={css({
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
          gap: '5',
          marginTop: '6',
        })}
      >
        {mastheadStamps(project).map((s) => (
          <SignalStamp key={s.label} label={s.label} values={[s.value]} />
        ))}
      </div>
    </section>
  )
}
