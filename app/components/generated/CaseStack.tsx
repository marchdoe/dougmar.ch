import { css } from '../../../styled-system/css'
import type { ProjectRecord } from './chapters'
import { SectionHead } from './SectionHead'

export function CaseStack({ stack }: { stack: string[] }) {
  if (stack.length === 0) return null
  return (
    <div className={css({ gridColumn: '1 / -1', marginTop: '6' })}>
      <SectionHead id="stack-head" title="Stack" note={`${stack.length} tools`} />
      <ul className={css({ listStyle: 'none', display: 'flex', flexWrap: 'wrap', gap: '8px' })}>
        {stack.map((s) => (
          <li
            key={s}
            className={css({
              bg: 'surface',
              borderWidth: '1px',
              borderStyle: 'solid',
              borderColor: 'textMuted',
              paddingBlock: '8px',
              paddingInline: '12px',
              fontSize: 'sm',
              fontWeight: 'bold',
              letterSpacing: 'wide',
              textTransform: 'uppercase',
            })}
          >
            {s}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function CaseLinks({ project }: { project: ProjectRecord }) {
  const links = [
    { label: 'Visit live', url: project.liveUrl ?? '' },
    { label: 'Source', url: project.githubUrl ?? '' },
    { label: 'Open project', url: project.externalUrl ?? '' },
  ].filter((l) => l.url)
  if (links.length === 0) return null
  return (
    <div
      className={css({
        gridColumn: '1 / -1',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '10px',
        marginTop: '6',
      })}
    >
      {links.map((l) => (
        <a
          key={l.label}
          href={l.url}
          target="_blank"
          rel="noopener noreferrer"
          className={css({
            minHeight: '44px',
            display: 'inline-flex',
            alignItems: 'center',
            paddingInline: '16px',
            borderWidth: '1px',
            borderStyle: 'solid',
            borderColor: 'text',
            fontSize: 'sm',
            fontWeight: 'bold',
            letterSpacing: 'wide',
            textTransform: 'uppercase',
            color: 'text',
            _hover: { bg: 'accent', color: 'accentText', borderColor: 'accent' },
          })}
        >
          {l.label}
        </a>
      ))}
    </div>
  )
}
