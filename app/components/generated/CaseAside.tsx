import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'
import { ClientList } from './ClientList'

type Project = (typeof projects)[number]

const head = css({
  textStyle: 'xl',
  fontFamily: 'display',
  fontWeight: 'normal',
  lineHeight: '1.12',
  marginBottom: '20px',
})

function Stack({ stack }: { stack: string[] }) {
  return (
    <section>
      <h2 className={head}>Stack</h2>
      <ul
        className={css({
          listStyle: 'none',
          display: 'flex',
          flexWrap: 'wrap',
          columnGap: '24px',
          rowGap: '8px',
        })}
      >
        {stack.map((item) => (
          <li
            key={item}
            className={css({ fontSize: '18px', fontWeight: '600', lineHeight: '1.5' })}
          >
            {item}
          </li>
        ))}
      </ul>
    </section>
  )
}

function OutboundLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      className={css({
        display: 'inline-flex',
        alignItems: 'center',
        minHeight: '48px',
        fontSize: '18px',
        fontWeight: '600',
        textDecorationLine: 'underline',
        textDecorationColor: 'accent',
        textDecorationThickness: '3px',
        textUnderlineOffset: '6px',
        '&:hover': { color: 'accent' },
      })}
    >
      {label}
    </a>
  )
}

export function CaseAside({ project }: { project: Project }) {
  const live = project.liveUrl ?? project.externalUrl
  return (
    <div
      className={css({
        display: 'grid',
        rowGap: { base: '32px', xl: '40px' },
        alignContent: 'start',
      })}
    >
      {project.clients?.length ? <ClientList clients={project.clients} /> : null}
      {project.stack?.length ? <Stack stack={project.stack} /> : null}
      <div className={css({ display: 'flex', flexWrap: 'wrap', columnGap: '28px' })}>
        {live ? <OutboundLink href={live} label="Visit the live site" /> : null}
        {project.githubUrl ? <OutboundLink href={project.githubUrl} label="Read the code" /> : null}
        <OutboundLink href="/work" label="All work" />
      </div>
    </div>
  )
}
