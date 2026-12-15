import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'

type Project = (typeof projects)[number]

const row = css({
  display: 'flex',
  flexWrap: 'wrap',
  columnGap: '28px',
  rowGap: '4px',
  marginTop: '32px',
})

const link = css({
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: '44px',
  fontSize: '18px',
  fontWeight: '600',
  color: 'accent',
  textDecoration: 'underline',
  textUnderlineOffset: '5px',
  _hover: { color: 'accentAlt' },
})

export function CaseLinks({ project }: { project: Project }) {
  const links = [
    { label: `Visit ${project.title}`, url: project.liveUrl ?? project.externalUrl },
    { label: 'Source on GitHub', url: project.githubUrl },
    { label: 'All work', url: '/work' },
  ].filter((item) => item.url)

  return (
    <div className={row}>
      {links.map((item) => (
        <a key={item.label} href={item.url} className={link}>
          {item.label}
        </a>
      ))}
    </div>
  )
}
