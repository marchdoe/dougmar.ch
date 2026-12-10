import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'
import { CaseLinks } from './CaseLinks'
import { SectionLabel } from './SectionLabel'

type Part = { label: string; text: string }

export function CaseBody({ project }: { project: (typeof projects)[number] }) {
  const parts = [
    { label: 'Problem', text: project.problem },
    { label: 'Approach', text: project.approach },
    { label: 'Outcome', text: project.outcome },
  ].filter((part): part is Part => Boolean(part.text))
  return (
    <section>
      <div
        className={css({
          display: 'grid',
          gridTemplateColumns: '1fr',
          columnGap: '40px',
          lg: { gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' },
        })}
      >
        {parts.map((part) => (
          <div key={part.label}>
            <SectionLabel>{part.label}</SectionLabel>
            <p
              className={css({
                fontSize: '15px',
                lineHeight: '1.6',
                color: 'text',
                maxWidth: '50ch',
              })}
            >
              {part.text}
            </p>
          </div>
        ))}
      </div>
      <CaseLinks stack={project.stack ?? []} liveUrl={project.liveUrl} />
    </section>
  )
}
