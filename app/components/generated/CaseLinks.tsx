import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'
import { textField } from './caseFields'

type Item = (typeof projects)[number]

export function CaseLinks({ project }: { project: Item }) {
  const links = [
    { label: 'Visit the live site →', href: textField(project, 'liveUrl') },
    { label: 'Read the source →', href: textField(project, 'githubUrl') },
    { label: 'Project page →', href: textField(project, 'externalUrl') },
  ].filter((l) => l.href)
  if (links.length === 0) return null
  return (
    <div
      className={css({ display: 'flex', flexWrap: 'wrap', columnGap: '24px', marginTop: '32px' })}
    >
      {links.map((l) => (
        <a
          key={l.label}
          href={l.href}
          className={css({
            display: 'inline-flex',
            alignItems: 'center',
            minHeight: '44px',
            fontSize: 'sm',
            fontWeight: 'bold',
            color: 'accent',
            textDecoration: 'underline',
            textUnderlineOffset: '4px',
            _hover: { color: 'accentAlt' },
          })}
        >
          {l.label}
        </a>
      ))}
    </div>
  )
}
