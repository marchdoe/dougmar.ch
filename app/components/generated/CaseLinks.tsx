import type { projects } from '../../content/projects'
import { css } from '../../../styled-system/css'
import { RevealSection } from './RevealSection'
import { SectionHead } from './SectionHead'

type Project = (typeof projects)[number]

export function CaseLinks({ project }: { project: Project }) {
  const stack = project.stack ?? []
  const links = [
    { label: `Visit ${project.title} ↗`, href: project.liveUrl ?? '' },
    { label: 'Source on GitHub ↗', href: project.githubUrl ?? '' },
    { label: 'Project link ↗', href: project.externalUrl ?? '' },
  ].filter((l) => l.href !== '')
  if (stack.length === 0 && links.length === 0) return null
  return (
    <RevealSection tone="plain" label="Stack and links">
      <SectionHead title="Stack" sub="Tools and links" />
      <ul
        className={css({
          listStyle: 'none',
          margin: '0',
          padding: '0',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '8px',
        })}
      >
        {stack.map((s) => (
          <li
            key={s}
            className={css({
              border: '1px solid',
              borderColor: 'borderStrong',
              borderRadius: 'sm',
              paddingBlock: '6px',
              paddingInline: '12px',
              fontSize: 'sm',
              color: 'text',
            })}
          >
            {s}
          </li>
        ))}
      </ul>
      <div
        className={css({ display: 'flex', flexWrap: 'wrap', columnGap: '24px', marginTop: '6' })}
      >
        {/* accent sits under 4.5:1 on bg at body size; accentAlt clears it */}
        {links.map((l) => (
          <a
            key={l.label}
            href={l.href}
            className={css({
              display: 'inline-flex',
              alignItems: 'center',
              minHeight: '44px',
              fontSize: 'base',
              fontWeight: 'bold',
              color: 'accentAlt',
              _hover: { color: 'text' },
            })}
          >
            {l.label}
          </a>
        ))}
      </div>
    </RevealSection>
  )
}
