import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'
import { textField } from './caseFields'
import { ClientRoster } from './ClientRoster'
import { Label } from './Label'

type Project = (typeof projects)[number]

export function CaseHeader({ project }: { project: Project }) {
  const rows = [
    { k: 'Year', v: String(project.year) },
    { k: 'Role', v: textField(project, 'role') },
    { k: 'Type', v: project.type },
    { k: 'Timeline', v: textField(project, 'timeline') },
    { k: 'Status', v: textField(project, 'status') },
  ].filter((row) => row.v !== '')
  return (
    <section
      className={css({
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        textAlign: 'right',
        paddingTop: '118px',
        paddingBottom: '48px',
        paddingInline: 'clamp(20px, 6vw, 112px)',
      })}
    >
      <Label
        className={css({
          color: 'textFaint',
          marginBottom: '14px',
          animation: 'wipe 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
          animationDelay: '80ms',
        })}
      >
        Case study · {project.type}
      </Label>
      <h1
        className={css({
          fontFamily: 'display',
          fontWeight: 'bold',
          fontVariant: 'small-caps',
          letterSpacing: 'wide',
          fontSize: { base: '4xl', md: 'hero' },
          lineHeight: 'tight',
          color: 'accent',
          animation: 'wipe 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
          animationDelay: '0ms',
        })}
      >
        {project.title}
      </h1>
      <dl
        className={css({
          marginTop: '20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '1',
          alignItems: 'flex-end',
        })}
      >
        {rows.map((row) => (
          <div
            key={row.k}
            className={css({
              display: 'flex',
              gap: '4',
              alignItems: 'baseline',
              justifyContent: 'flex-end',
            })}
          >
            <dt
              className={css({
                color: 'textFaint',
                textStyle: 'xs',
                letterSpacing: 'wide',
                fontVariantCaps: 'all-small-caps',
                textTransform: 'lowercase',
              })}
            >
              {row.k}
            </dt>
            <dd className={css({ margin: '0', color: 'text', textStyle: 'base' })}>{row.v}</dd>
          </div>
        ))}
      </dl>
      {project.liveUrl ? (
        <a
          href={project.liveUrl}
          className={css({
            marginTop: '8px',
            display: 'inline-flex',
            alignItems: 'center',
            minHeight: '44px',
            fontWeight: 'bold',
            textStyle: 'base',
          })}
        >
          Visit {project.title} →
        </a>
      ) : null}
      <ClientRoster clients={project.clients ?? []} href={`/work/${project.slug}`} />
    </section>
  )
}
