import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'

type Project = (typeof projects)[number]

export function Narrative({ project }: { project: Project }) {
  const parts = [
    { label: 'Summary', text: project.description },
    { label: 'Problem', text: project.problem },
    { label: 'Approach', text: project.approach },
    { label: 'Outcome', text: project.outcome },
  ].filter((p) => p.text)
  return (
    <div className={css({ minWidth: '0' })}>
      {parts.map((p) => (
        <section key={p.label} className={css({ marginTop: '48px' })}>
          <h2
            className={css({
              fontFamily: 'display',
              fontWeight: 'bold',
              fontVariationSettings: "'wdth' 118",
              fontSize: '32px',
              lineHeight: '1',
              letterSpacing: '-0.015em',
              color: 'text',
              marginBottom: '16px',
            })}
          >
            {p.label}
          </h2>
          <p
            className={css({
              fontSize: '16px',
              lineHeight: '1.55',
              maxWidth: '46ch',
              color: 'text',
            })}
          >
            {p.text}
          </p>
        </section>
      ))}
      {project.liveUrl ? (
        <a
          href={project.liveUrl}
          className={css({
            display: 'inline-flex',
            alignItems: 'center',
            minHeight: '44px',
            marginTop: '32px',
            fontWeight: 'bold',
            color: 'text',
            textDecoration: 'underline',
            textUnderlineOffset: '3px',
            textDecorationColor: 'accent',
          })}
        >
          Visit {project.title} ↗
        </a>
      ) : null}
    </div>
  )
}
