import { createFileRoute } from '@tanstack/react-router'
import { css, cx } from '../../styled-system/css'
import { WhitePaper } from '../components/WhitePaper'
import { CaseStudy } from '../components/generated/CaseStudy'
import { ticketList } from '../components/generated/order'
import { ProjectGates } from '../components/generated/ProjectGates'
import { ProjectTicket } from '../components/generated/ProjectTicket'
import { shell, shellFoot, shellTop } from '../components/generated/styles'

export const Route = createFileRoute('/work/$slug')({ component: CaseStudyPage })

function NotFound() {
  return (
    <div className={cx(shell, shellTop, shellFoot)}>
      <h1 className={css({ fontFamily: 'display', textStyle: '4xl', color: 'text' })}>
        No ticket here
      </h1>
      <a
        href="/work"
        className={css({
          display: 'inline-flex',
          minHeight: '44px',
          alignItems: 'center',
          color: 'accent',
        })}
      >
        See all work →
      </a>
    </div>
  )
}

function CaseStudyPage() {
  const { slug } = Route.useParams()
  const index = ticketList.findIndex((p) => p.slug === slug)
  const project = ticketList[index]
  if (!project) return <NotFound />
  return (
    <>
      <div className={cx(shell, shellTop)}>
        <ProjectTicket project={project} n={index + 1} />
      </div>
      {project.slug === 'dougmar-ch' ? (
        <WhitePaper />
      ) : (
        <div className={shell}>
          <CaseStudy project={project} />
        </div>
      )}
      <div className={cx(shell, shellFoot)}>
        <ProjectGates index={index} />
      </div>
    </>
  )
}
