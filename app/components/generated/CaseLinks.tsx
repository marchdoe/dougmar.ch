import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'

type Project = (typeof projects)[number]

export function CaseLinks({ project }: { project: Project }) {
  const stack = project.stack ?? []
  return (
    <section
      className={css({
        paddingTop: '48px',
        borderTopWidth: '1px',
        borderTopStyle: 'solid',
        borderTopColor: 'borderStrong',
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
      })}
    >
      {stack.length > 0 ? (
        <div>
          <div
            className={css({
              textStyle: '2xs',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: 'accent',
              fontWeight: 'semibold',
              marginBottom: '12px',
            })}
          >
            Stack
          </div>
          <div
            className={css({ display: 'flex', flexWrap: 'wrap', columnGap: '18px', rowGap: '6px' })}
          >
            {stack.map((item) => (
              <span
                key={item}
                className={css({
                  textStyle: 'sm',
                  color: 'text',
                  fontVariant: 'small-caps',
                  letterSpacing: 'wide',
                })}
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      ) : null}
      {project.liveUrl ? (
        <a
          href={project.liveUrl}
          rel="noopener noreferrer"
          target="_blank"
          className={css({
            textStyle: 'sm',
            fontWeight: 'semibold',
            color: 'accent',
            alignSelf: 'start',
            borderBottomWidth: '1px',
            borderBottomStyle: 'solid',
            borderBottomColor: 'accent',
            paddingBottom: '2px',
          })}
        >
          Visit {project.title} ↗
        </a>
      ) : null}
    </section>
  )
}
