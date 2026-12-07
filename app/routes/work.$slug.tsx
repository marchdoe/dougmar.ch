import { createFileRoute } from '@tanstack/react-router'
import { css } from '../../styled-system/css'
import { WhitePaper } from '../components/WhitePaper'
import { CaseBody } from '../components/generated/CaseBody'
import { CaseHeader } from '../components/generated/CaseHeader'
import { projects } from '../content/projects'

export const Route = createFileRoute('/work/$slug')({ component: WorkDetailPage })

function CaseMissing() {
  return (
    <section
      className={css({
        paddingTop: '118px',
        paddingBottom: '64px',
        paddingInline: 'clamp(20px, 6vw, 112px)',
        textAlign: 'right',
      })}
    >
      <h1
        className={css({
          fontFamily: 'display',
          fontWeight: 'bold',
          fontVariant: 'small-caps',
          letterSpacing: 'wide',
          textStyle: '4xl',
          color: 'accent',
        })}
      >
        Not found
      </h1>
      <a
        href="/"
        className={css({
          display: 'inline-block',
          marginTop: '4',
          fontWeight: 'bold',
          textStyle: 'base',
        })}
      >
        Back to the index →
      </a>
    </section>
  )
}

function WorkDetailPage() {
  const { slug } = Route.useParams()
  const project = projects.find((p) => p.slug === slug)
  if (!project) return <CaseMissing />
  return (
    <>
      <CaseHeader project={project} />
      {project.slug === 'dougmar-ch' ? <WhitePaper /> : <CaseBody project={project} />}
    </>
  )
}
