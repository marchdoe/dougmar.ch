import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'
import { ZoneHead } from './ZoneHead'

type Project = (typeof projects)[number]
type Link = { label: string; href: string }

function CaseAside({ project }: { project: Project }) {
  const links = [
    { label: 'Visit live', href: project.liveUrl },
    { label: 'Source', href: project.githubUrl },
  ].filter((l): l is Link => typeof l.href === 'string' && l.href.length > 0)
  return (
    <aside className={css({ display: 'flex', flexDirection: 'column', gap: '4', paddingTop: '4' })}>
      <span
        className={css({
          textStyle: '2xs',
          fontWeight: 'bold',
          letterSpacing: 'wider',
          textTransform: 'uppercase',
          color: 'textFaint',
        })}
      >
        Stack
      </span>
      <ul
        className={css({
          listStyle: 'none',
          margin: '0',
          padding: '0',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '2',
        })}
      >
        {(project.stack ?? []).map((s) => (
          <li
            key={s}
            className={css({
              textStyle: 'sm',
              color: 'text',
              borderWidth: '1px',
              borderStyle: 'solid',
              borderColor: 'border',
              paddingInline: '2',
              paddingBlock: '1',
            })}
          >
            {s}
          </li>
        ))}
      </ul>
      {links.map((l) => (
        <a
          key={l.href}
          href={l.href}
          className={css({
            display: 'inline-flex',
            alignItems: 'center',
            minHeight: '44px',
            textStyle: '2xs',
            fontWeight: 'bold',
            letterSpacing: 'wide',
            textTransform: 'uppercase',
            color: 'accentAlt',
          })}
        >
          {l.label} →
        </a>
      ))}
    </aside>
  )
}

export function CaseBody({ project }: { project: Project }) {
  const rows = [
    { k: 'Problem', v: project.problem },
    { k: 'Approach', v: project.approach },
    { k: 'Outcome', v: project.outcome },
    { k: 'Overview', v: project.description },
  ].filter((r) => Boolean(r.v))
  return (
    <section
      className={css({
        bg: 'bgAlt',
        paddingBlock: 'clamp(40px, 8vh, 96px)',
        paddingInline: 'clamp(24px, 6vw, 112px)',
        '@supports (animation-timeline: view())': {
          animationName: 'rise',
          animationTimeline: 'view()',
          animationRange: 'entry 0% entry 40%',
          animationFillMode: 'both',
        },
      })}
    >
      <ZoneHead label="The work" count={`${project.type}, ${project.year}`} />
      <div
        className={css({
          display: 'grid',
          gridTemplateColumns: { base: 'minmax(0, 1fr)', lg: 'minmax(0, 3fr) minmax(0, 1fr)' },
          columnGap: '7',
          rowGap: '5',
        })}
      >
        <div>
          {rows.map((r) => (
            <div
              key={r.k}
              className={css({
                display: 'grid',
                gridTemplateColumns: { base: 'minmax(0, 1fr)', md: '150px minmax(0, 1fr)' },
                columnGap: '5',
                rowGap: '2',
                paddingBlock: '5',
                borderBottomWidth: '1px',
                borderBottomStyle: 'solid',
                borderBottomColor: 'border',
              })}
            >
              <h2
                className={css({
                  fontFamily: 'body',
                  textStyle: '2xs',
                  fontWeight: 'bold',
                  letterSpacing: 'wider',
                  textTransform: 'uppercase',
                  color: 'accent',
                })}
              >
                {r.k}
              </h2>
              <p
                className={css({
                  fontFamily: 'display',
                  textStyle: 'lede',
                  lineHeight: 'normal',
                  color: 'text',
                  maxWidth: '52ch',
                })}
              >
                {r.v}
              </p>
            </div>
          ))}
        </div>
        <CaseAside project={project} />
      </div>
    </section>
  )
}
