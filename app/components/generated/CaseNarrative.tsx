import { css } from '../../../styled-system/css'
import type { ProjectRecord } from './chapters'

export function CaseNarrative({ project }: { project: ProjectRecord }) {
  const parts = [
    { label: 'Summary', text: project.description ?? '' },
    { label: 'Problem', text: project.problem ?? '' },
    { label: 'Approach', text: project.approach ?? '' },
    { label: 'Outcome', text: project.outcome ?? '' },
  ].filter((p) => p.text)
  return (
    <div
      className={css({
        minWidth: '0',
        borderLeft: '2px solid',
        borderLeftColor: 'accent',
        paddingLeft: { base: '16px', md: '24px' },
      })}
    >
      {parts.map((p) => (
        <div key={p.label}>
          <div
            className={css({
              fontSize: 'xs',
              fontWeight: 'bold',
              letterSpacing: 'wider',
              textTransform: 'uppercase',
              color: 'accent',
              marginTop: '24px',
              marginBottom: '12px',
            })}
          >
            {p.label}
          </div>
          <p
            className={css({
              fontSize: 'base',
              lineHeight: '1.55',
              maxWidth: '50ch',
              color: 'text',
              overflowWrap: 'break-word',
            })}
          >
            {p.text}
          </p>
        </div>
      ))}
    </div>
  )
}
