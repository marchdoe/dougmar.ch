import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'

type Project = (typeof projects)[number]

const linkClass = css({
  textStyle: 'sm',
  fontWeight: 'semibold',
  color: 'accent',
  borderBottomWidth: '1px',
  borderBottomStyle: 'solid',
  borderBottomColor: 'accent',
  paddingBottom: '2px',
  _hover: { textDecoration: 'none', color: 'accentAlt', borderBottomColor: 'accentAlt' },
})

export function FeatureCard({ project }: { project: Project }) {
  const meta = [project.role, String(project.year)].filter(Boolean).join(' · ')
  const external = project.externalUrl ?? project.liveUrl
  return (
    <article
      className={css({
        display: 'grid',
        gap: '16px',
        padding: '28px',
        bg: 'surface',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: 'border',
        borderRadius: 'md',
        marginBottom: '40px',
      })}
    >
      <div
        className={css({
          textStyle: '2xs',
          letterSpacing: '0.16em',
          textTransform: 'uppercase',
          color: 'accent',
          fontWeight: 'semibold',
        })}
      >
        Featured
      </div>
      <div
        className={css({
          fontFamily: 'display',
          fontWeight: 'black',
          fontStyle: 'italic',
          fontSize: 'clamp(34px, 6vw, 64px)',
          lineHeight: '0.95',
          letterSpacing: '-0.02em',
          color: 'text',
        })}
      >
        {project.title}
      </div>
      {project.problem ? (
        <p
          className={css({
            textStyle: 'base',
            color: 'textMuted',
            maxWidth: '50ch',
            lineHeight: '1.55',
          })}
        >
          {project.problem}
        </p>
      ) : null}
      <div
        className={css({
          textStyle: 'xs',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          color: 'textFaint',
        })}
      >
        {meta}
      </div>
      <div
        className={css({ display: 'flex', flexWrap: 'wrap', gap: '24px', alignItems: 'baseline' })}
      >
        <a href={`/work/${project.slug}`} className={linkClass}>
          Read the case →
        </a>
        {external ? (
          <a href={external} className={linkClass} rel="noopener noreferrer" target="_blank">
            Visit {project.title} ↗
          </a>
        ) : null}
      </div>
    </article>
  )
}
