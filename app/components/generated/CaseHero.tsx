import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'
import { textField } from './caseFields'

type Item = (typeof projects)[number]

export function CaseHero({ project }: { project: Item }) {
  const meta = [
    { label: 'Year', value: String(project.year) },
    { label: 'Type', value: project.type },
    { label: 'Role', value: textField(project, 'role') },
    { label: 'Timeline', value: textField(project, 'timeline') },
    { label: 'Status', value: textField(project, 'status') },
  ].filter((m) => m.value)
  return (
    <section
      className={css({
        bg: 'field',
        color: 'fieldInk',
        paddingTop: { base: '40px', lg: '72px' },
        paddingBottom: { base: '40px', lg: '56px' },
        paddingInline: { base: '5vw', lg: '6vw' },
        display: 'flex',
        flexDirection: 'column',
        gap: { base: '24px', lg: '34px' },
      })}
    >
      <div
        className={css({
          fontSize: 'sm',
          fontVariant: 'small-caps',
          textTransform: 'lowercase',
          letterSpacing: 'wider',
          color: 'fieldInk',
        })}
      >
        Case study
      </div>
      <h1
        className={css({
          fontFamily: 'display',
          fontWeight: 'bold',
          fontVariant: 'small-caps',
          fontSize: { base: '4xl', lg: '5xl' },
          lineHeight: '0.95',
          letterSpacing: '0.01em',
          color: 'fieldInk',
          animation: 'settle 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
          animationDelay: '0ms',
        })}
      >
        {project.title}
      </h1>
      <dl
        className={css({
          display: 'flex',
          flexWrap: 'wrap',
          rowGap: '16px',
          columnGap: '32px',
          margin: '0',
        })}
      >
        {meta.map((m) => (
          <div
            key={m.label}
            className={css({
              borderLeftWidth: '2px',
              borderLeftStyle: 'solid',
              borderLeftColor: 'fieldBorder',
              paddingLeft: '12px',
            })}
          >
            <dt
              className={css({
                fontSize: 'xs',
                fontVariant: 'small-caps',
                textTransform: 'lowercase',
                letterSpacing: 'wide',
                color: 'fieldInk',
              })}
            >
              {m.label}
            </dt>
            <dd
              className={css({
                margin: '0',
                fontFamily: 'display',
                fontSize: 'lg',
                color: 'fieldInk',
              })}
            >
              {m.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
