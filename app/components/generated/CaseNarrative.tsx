import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'

type Project = (typeof projects)[number]
type Part = { label: string; body: string }

export function CaseNarrative({ project }: { project: Project }) {
  const parts = [
    { label: 'Summary', body: project.description },
    { label: 'Problem', body: project.problem },
    { label: 'Approach', body: project.approach },
    { label: 'Outcome', body: project.outcome },
  ].filter((p): p is Part => typeof p.body === 'string' && p.body !== '')
  return (
    <div>
      {parts.map((p) => (
        <section key={p.label}>
          <h2
            className={css({
              marginTop: '48px',
              marginBottom: '16px',
              fontFamily: 'display',
              fontSize: '13px',
              fontWeight: 'normal',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              color: 'textMuted',
              _first: { marginTop: '0px' },
            })}
          >
            {p.label}
          </h2>
          <p
            className={css({
              margin: '0px',
              fontSize: { base: '18px', xl: '20px' },
              lineHeight: '1.55',
              maxWidth: '60ch',
            })}
          >
            {p.body}
          </p>
        </section>
      ))}
    </div>
  )
}
