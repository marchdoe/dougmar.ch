import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'

type Project = (typeof projects)[number]

export function CaseNarrative({ project }: { project: Project }) {
  const sections = [
    { title: 'Summary', body: project.description },
    { title: 'Problem', body: project.problem },
    { title: 'Approach', body: project.approach },
    { title: 'Outcome', body: project.outcome },
  ].filter((section) => section.body)

  return (
    <div
      className={css({
        display: 'grid',
        rowGap: { base: '32px', xl: '40px' },
        alignContent: 'start',
      })}
    >
      {sections.map((section) => (
        <section key={section.title}>
          <h2
            className={css({
              textStyle: 'xl',
              fontFamily: 'display',
              fontWeight: 'normal',
              lineHeight: '1.12',
              marginBottom: { base: '16px', xl: '20px' },
            })}
          >
            {section.title}
          </h2>
          <p className={css({ fontSize: '18px', lineHeight: '1.6', maxWidth: '54ch' })}>
            {section.body}
          </p>
        </section>
      ))}
    </div>
  )
}
