import { css } from '../../../styled-system/css'
import type { Project } from '../../content/projects'

function outbound(p: Project) {
  return [
    { label: 'Visit the live site', url: p.liveUrl ?? '' },
    { label: 'Source on GitHub', url: p.githubUrl ?? '' },
    { label: 'Open the project', url: p.externalUrl ?? '' },
  ].filter((l) => l.url !== '')
}

const labelCls = css({
  display: 'block',
  fontWeight: 'bold',
  textTransform: 'uppercase',
  textStyle: 'sm',
  letterSpacing: 'wider',
  color: 'textMuted',
  paddingTop: '3',
  marginBottom: '3',
  borderTopWidth: '1px',
  borderTopStyle: 'solid',
  borderTopColor: 'borderStrong',
})

function CaseStack({ stack }: { stack: string[] }) {
  if (stack.length === 0) return null
  return (
    <div>
      <span className={labelCls}>Stack</span>
      <ul
        className={css({
          listStyle: 'none',
          padding: '0',
          margin: '0',
          display: 'flex',
          flexWrap: 'wrap',
          columnGap: '4',
          rowGap: '1',
        })}
      >
        {stack.map((s) => (
          <li
            key={s}
            className={css({
              textStyle: 'sm',
              fontWeight: 'bold',
              fontVariant: 'small-caps',
              textTransform: 'lowercase',
              letterSpacing: 'wide',
            })}
          >
            {s}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function CaseExtras({ project }: { project: Project }) {
  const stack = project.stack ?? []
  const links = outbound(project)
  if (stack.length === 0 && links.length === 0) return null
  return (
    <div
      className={css({
        marginTop: '7',
        display: 'grid',
        gridTemplateColumns: { base: '1fr', md: 'minmax(0, 2fr) minmax(0, 1fr)' },
        gap: '6',
      })}
    >
      <CaseStack stack={stack} />
      <div
        className={css({
          display: 'flex',
          flexDirection: 'column',
          alignItems: { md: 'flex-end' },
          gridColumn: { md: '2' },
        })}
      >
        {links.map((l) => (
          <a
            key={l.label}
            href={l.url}
            className={css({
              textStyle: 'sm',
              fontWeight: 'bold',
              minHeight: '44px',
              display: 'inline-flex',
              alignItems: 'center',
            })}
          >
            {l.label} →
          </a>
        ))}
      </div>
    </div>
  )
}
