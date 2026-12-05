import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'

type Project = (typeof projects)[number]

export function CaseLinks({ project }: { project: Project }) {
  const links = [
    { label: 'Visit live site', url: project.liveUrl ?? '' },
    { label: 'Open project', url: project.externalUrl ?? '' },
    { label: 'Source on GitHub', url: project.githubUrl ?? '' },
  ].filter((link) => link.url !== '')
  return (
    <div
      className={css({
        display: 'flex',
        flexWrap: 'wrap',
        columnGap: '24px',
        rowGap: '8px',
        marginTop: '48px',
      })}
    >
      {links.map((link) => (
        <a
          key={link.label}
          href={link.url}
          className={css({
            display: 'inline-flex',
            alignItems: 'center',
            minHeight: '44px',
            fontWeight: 'bold',
            fontSize: '13px',
            letterSpacing: '0.09em',
            textTransform: 'uppercase',
            color: 'text',
            borderBottomWidth: '2px',
            borderBottomStyle: 'solid',
            borderBottomColor: 'accent',
          })}
        >
          {link.label} ↗
        </a>
      ))}
    </div>
  )
}
