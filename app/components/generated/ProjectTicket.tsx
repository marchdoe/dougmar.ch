import { css, cx } from '../../../styled-system/css'
import { identity } from '../../content/about'
import type { ticketList } from './order'
import { InteriorTicket } from './InteriorTicket'
import { lbl } from './styles'
import { textField } from './text'
import { TicketTop } from './TicketTop'

type Project = (typeof ticketList)[number]

function ProjectStub({ project, n }: { project: Project; n: number }) {
  const facts = [project.type, textField(project, 'status')].filter((v) => v)
  return (
    <div className={css({ display: 'flex', flexDirection: 'column', gap: '12px' })}>
      <span className={cx(lbl, css({ color: 'fieldInkMuted' }))}>
        No. {String(n).padStart(2, '0')}
      </span>
      <span
        className={css({
          fontFamily: 'display',
          fontSize: { base: '56px', md: '72px', xl: '96px' },
          lineHeight: '0.85',
          color: 'accentAlt',
          fontVariantNumeric: 'lining-nums',
        })}
      >
        {project.year}
      </span>
      {facts.map((fact) => (
        <span key={fact} className={cx(lbl, css({ color: 'fieldInkMuted' }))}>
          {fact}
        </span>
      ))}
    </div>
  )
}

function ProjectHead({ project }: { project: Project }) {
  return (
    <>
      <TicketTop>
        <b className={css({ color: 'accentAlt', fontWeight: 'bold' })}>Admit one</b>
        <span>{identity.name}</span>
        <span>{identity.role}</span>
      </TicketTop>
      <h1
        className={css({
          fontFamily: 'display',
          fontSize: { base: '48px', md: '72px', xl: '120px' },
          lineHeight: '0.92',
          letterSpacing: '-0.015em',
          fontWeight: 'normal',
          color: 'fieldInk',
          maxWidth: '100%',
          marginTop: { base: '28px', md: '44px', xl: '56px' },
          marginBottom: '8px',
          animation: 'settle 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
          animationDelay: '0ms',
        })}
      >
        {project.title}
      </h1>
    </>
  )
}

export function ProjectTicket({ project, n }: { project: Project; n: number }) {
  return (
    <InteriorTicket
      body={<ProjectHead project={project} />}
      stub={<ProjectStub project={project} n={n} />}
    />
  )
}
