import { createFileRoute } from '@tanstack/react-router'
import { css } from '../../styled-system/css'
import { WhitePaper } from '../components/WhitePaper'
import { CaseStudy } from '../components/generated/CaseStudy'
import { PageTitle } from '../components/generated/PageTitle'
import { projects } from '../content/projects'

export const Route = createFileRoute('/work/$slug')({ component: WorkDetailPage })

const backLink = css({
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: '44px',
  textDecoration: 'underline',
  textDecorationThickness: '3px',
  textUnderlineOffset: '5px',
})

function WorkDetailPage() {
  const { slug } = Route.useParams()
  const project = projects.find((entry) => entry.slug === slug)

  if (!project) {
    return (
      <PageTitle title="No answer">
        <a href="/work" className={backLink}>
          See all the work
        </a>
      </PageTitle>
    )
  }

  return (
    <>
      <PageTitle title={project.title}>{`${project.type}, ${project.year}`}</PageTitle>
      {project.slug === 'dougmar-ch' ? <WhitePaper /> : <CaseStudy project={project} />}
    </>
  )
}
