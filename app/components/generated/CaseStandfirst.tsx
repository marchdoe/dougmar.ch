import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'

type Proj = (typeof projects)[number]
type Extra = { timeline?: string; status?: string }

export function CaseStandfirst({ project }: { project: Proj }) {
  const p = project as Proj & Extra
  const line = [p.role, p.timeline, p.status].filter(Boolean).join(', ')
  return (
    <header>
      <div
        className={css({
          fontSize: '13px',
          fontWeight: 'bold',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          color: 'textMuted',
          paddingBottom: '10px',
          borderBottomStyle: 'solid',
          borderBottomWidth: '3px',
          borderBottomColor: 'borderStrong',
        })}
      >
        {p.type} · {p.year}
      </div>
      {line ? (
        <p
          className={css({
            fontFamily: 'display',
            fontWeight: 'bold',
            textStyle: '2xl',
            marginTop: '24px',
            maxWidth: '30ch',
            color: 'text',
          })}
        >
          {line}
        </p>
      ) : null}
    </header>
  )
}
