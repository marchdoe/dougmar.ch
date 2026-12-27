import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'
import { SectionHead } from './SectionHead'

type Project = (typeof projects)[number]

// At xl each head sits in its own column, on the first line of its text.
const part = css({
  display: { xl: 'grid' },
  gridTemplateColumns: { xl: '208px minmax(0, 1fr)' },
  columnGap: { xl: '32px' },
  alignItems: { xl: 'baseline' },
})

function Prose({ text }: { text: string }) {
  return (
    <div className={css({ minWidth: '0' })}>
      {text.split('\n\n').map((paragraph) => (
        <p
          key={paragraph}
          className={css({
            textStyle: 'lede',
            lineHeight: '1.5',
            maxWidth: '50ch',
            margin: '0',
            marginBottom: '1em',
          })}
        >
          {paragraph}
        </p>
      ))}
    </div>
  )
}

export function CaseText({ project }: { project: Project }) {
  const parts = [
    { head: 'Problem', text: project.problem },
    { head: 'Approach', text: project.approach },
    { head: 'Outcome', text: project.outcome },
  ]
  return (
    <div
      className={css({
        minWidth: '0',
        paddingTop: { base: '48px', lg: '56px' },
        gridColumn: { lg: '1' },
        gridRow: { lg: '1' },
      })}
    >
      <p
        className={css({
          fontSize: { base: '26px', xl: '36px' },
          lineHeight: '1.1',
          fontFamily: 'display',
          fontWeight: 'bold',
          margin: '0',
          marginBottom: '4',
        })}
      >
        {`${project.type}, ${project.year}`}
      </p>
      {project.description ? <Prose text={project.description} /> : null}
      {parts.map((item) =>
        item.text ? (
          <section key={item.head} className={part}>
            <SectionHead>{item.head}</SectionHead>
            <Prose text={item.text} />
          </section>
        ) : null
      )}
    </div>
  )
}
