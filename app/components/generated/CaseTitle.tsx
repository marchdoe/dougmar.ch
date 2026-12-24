import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'
import { Dim } from './Dim'

type Project = (typeof projects)[number]

export function CaseTitle({ project }: { project: Project }) {
  return (
    <section
      className={css({
        marginTop: { base: '28px', md: '32px' },
        maxWidth: { xl: 'calc((100% - 264px) * 2 / 3 + 168px)' },
      })}
    >
      <div className={css({ display: 'inline-block', maxWidth: '100%' })}>
        <Dim>h1, Space Mono Bold</Dim>
        {/* Sized to the longest single-word title (11 chars) against its column at each width */}
        <h1
          className={css({
            margin: '0px',
            fontFamily: 'display',
            fontWeight: 'bold',
            fontSize: { base: '44px', md: '96px', xl: '112px' },
            lineHeight: '1',
            letterSpacing: '-0.04em',
            color: 'text',
          })}
        >
          {project.title}
        </h1>
      </div>
      <p
        className={css({
          marginTop: '20px',
          marginBottom: '0px',
          fontFamily: 'display',
          fontSize: 'sm',
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          color: 'textMuted',
        })}
      >
        {project.type}, {project.year}
      </p>
    </section>
  )
}
