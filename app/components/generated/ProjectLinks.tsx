import { css, cx } from '../../../styled-system/css'
import type { ticketList } from './order'
import { lbl } from './styles'
import { textField } from './text'

type Project = (typeof ticketList)[number]
type Link = { label: string; href: string }

export function ProjectMeta({ project }: { project: Project }) {
  const rows = [
    { k: 'Role', v: project.role ?? '' },
    { k: 'Timeline', v: textField(project, 'timeline') },
  ].filter((row) => row.v)
  return (
    <div
      className={css({
        display: 'flex',
        flexWrap: 'wrap',
        rowGap: '12px',
        columnGap: '32px',
        paddingTop: '24px',
      })}
    >
      {rows.map((row) => (
        <div key={row.k} className={css({ display: 'flex', flexDirection: 'column', gap: '4px' })}>
          <span className={cx(lbl, css({ color: 'fieldInkMuted' }))}>{row.k}</span>
          <span className={css({ fontSize: '16px', color: 'fieldInk' })}>{row.v}</span>
        </div>
      ))}
    </div>
  )
}

export function ProjectLinks({ project }: { project: Project }) {
  const links = [
    { label: 'Live site', href: project.liveUrl ?? '' },
    { label: 'Source on GitHub', href: project.githubUrl ?? '' },
    { label: 'Visit the project', href: project.externalUrl ?? '' },
  ].filter((link): link is Link => Boolean(link.href))
  return (
    <section className={css({ paddingTop: '48px' })}>
      <h2 className={cx(lbl, css({ color: 'fieldInkMuted', marginBottom: '16px' }))}>Stack</h2>
      <div className={css({ display: 'flex', flexWrap: 'wrap', rowGap: '8px', columnGap: '8px' })}>
        {(project.stack ?? []).map((item) => (
          <span
            key={item}
            className={cx(
              lbl,
              css({
                border: '1px solid',
                borderColor: 'fieldBorder',
                paddingBlock: '6px',
                paddingInline: '10px',
                color: 'fieldInk',
              })
            )}
          >
            {item}
          </span>
        ))}
      </div>
      <div
        className={css({ display: 'flex', flexWrap: 'wrap', columnGap: '28px', marginTop: '16px' })}
      >
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className={css({
              minHeight: '44px',
              display: 'inline-flex',
              alignItems: 'center',
              color: 'accentAlt',
              fontWeight: 'bold',
              fontSize: '15px',
            })}
          >
            {link.label} →
          </a>
        ))}
      </div>
    </section>
  )
}
