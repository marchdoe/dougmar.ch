import { createFileRoute } from '@tanstack/react-router'
import { CaseStudy } from '../components/generated/CaseStudy'
import { MissingProject } from '../components/generated/MissingProject'
import { PageTitle } from '../components/generated/PageTitle'
import { WhitePaper } from '../components/WhitePaper'
import { projects } from '../content/projects'

export const Route = createFileRoute('/work/$slug')({ component: WorkDetailPage })

function WorkDetailPage() {
  const { slug } = Route.useParams()
  const project = projects.find((entry) => entry.slug === slug)

  if (!project) return <MissingProject />

  return (
    <article data-page="work">
      <PageTitle>{project.title}</PageTitle>
      {project.slug === 'dougmar-ch' ? <WhitePaper /> : <CaseStudy project={project} />}
    </article>
  )
}
