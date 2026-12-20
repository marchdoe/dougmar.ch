import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'

type Project = (typeof projects)[number]

export function CaseLinks({ project }: { project: Project }) {
  const links = [
    { label: 'Live site', href: project.liveUrl },
    { label: 'Source on GitHub', href: project.githubUrl },
    { label: 'Project page', href: project.externalUrl },
  ].flatMap((l) => (l.href ? [{ label: l.label, href: l.href }] : []))
  if (links.length === 0) return null
  return (
    <div
      className={css({
        marginTop: '40px',
        borderBottom: '1px solid',
        borderBottomColor: 'fieldBorder',
      })}
    >
      {links.map((l) => (
        <a
          key={l.label}
          href={l.href}
          rel="noreferrer"
          className={css({
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            minHeight: '56px',
            borderTop: '1px solid',
            borderTopColor: 'fieldBorder',
            fontFamily: 'display',
            fontSize: { base: '22px', lg: '28px' },
            textDecoration: 'none',
            color: 'fieldInk',
            _hover: { color: 'fieldInk', textDecoration: 'underline' },
          })}
        >
          {l.label}
          <span
            aria-hidden="true"
            className={css({ fontFamily: 'body', fontSize: '20px', color: 'fieldInkMuted' })}
          >
            →
          </span>
        </a>
      ))}
    </div>
  )
}
