import { createFileRoute } from '@tanstack/react-router'
import { css } from '../../styled-system/css'
import { WhitePaper } from '../components/WhitePaper'
import { CaseBody } from '../components/generated/CaseBody'
import { CaseMasthead } from '../components/generated/CaseMasthead'
import { MoreWork } from '../components/generated/MoreWork'
import { PaperField } from '../components/generated/PaperField'
import { Reveal } from '../components/generated/Reveal'
import { projects } from '../content/projects'

export const Route = createFileRoute('/work/$slug')({ component: WorkPage })

function NotFound() {
  return (
    <PaperField>
      <h1
        className={css({
          fontFamily: 'display',
          fontWeight: 'normal',
          textTransform: 'uppercase',
          fontSize: 'clamp(48px, 6vw, 96px)',
          lineHeight: '0.84',
          color: 'text',
        })}
      >
        Not in the index
      </h1>
      <a
        href="/"
        className={css({
          display: 'inline-flex',
          marginTop: '24px',
          minHeight: '44px',
          alignItems: 'center',
          color: 'accent',
          fontWeight: 'bold',
        })}
      >
        Back to the work
      </a>
    </PaperField>
  )
}

function WorkPage() {
  const { slug } = Route.useParams()
  const project = projects.find((p) => p.slug === slug)
  if (!project) return <NotFound />
  return (
    <>
      <PaperField>
        <CaseMasthead project={project} />
      </PaperField>
      {project.slug === 'dougmar-ch' ? (
        <WhitePaper />
      ) : (
        <PaperField>
          <Reveal>
            <CaseBody project={project} />
          </Reveal>
          <Reveal>
            <MoreWork slug={project.slug} />
          </Reveal>
        </PaperField>
      )}
    </>
  )
}
