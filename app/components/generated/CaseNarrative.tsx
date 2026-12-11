import type { projects } from '../../content/projects'
import { css } from '../../../styled-system/css'
import { RevealSection } from './RevealSection'

type Project = (typeof projects)[number]

export function CaseNarrative({ project }: { project: Project }) {
  const sections = [
    { head: 'Approach', body: project.approach ?? '' },
    { head: 'Outcome', body: project.outcome ?? '' },
  ].filter((s) => s.body !== '')
  if (sections.length === 0) return null
  return (
    <RevealSection tone="alt" label="Case study">
      {sections.map((s) => (
        <div
          key={s.head}
          className={css({
            display: 'grid',
            gridTemplateColumns: { base: 'minmax(0, 1fr)', md: '200px minmax(0, 1fr)' },
            columnGap: '8',
            rowGap: '4',
            alignItems: 'baseline',
            marginTop: '7',
            _first: { marginTop: '0' },
          })}
        >
          <h2
            className={css({
              fontFamily: 'display',
              textTransform: 'uppercase',
              fontWeight: 'normal',
              textStyle: 'md',
              color: 'text',
            })}
          >
            {s.head}
          </h2>
          <p
            className={css({
              fontSize: 'base',
              lineHeight: '1.5',
              color: 'text',
              maxWidth: '48ch',
              margin: '0',
            })}
          >
            {s.body}
          </p>
        </div>
      ))}
    </RevealSection>
  )
}
