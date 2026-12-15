import { createFileRoute } from '@tanstack/react-router'
import { CaseStudy } from '../components/generated/CaseStudy'
import { InteriorCourt } from '../components/generated/InteriorCourt'
import { MissingProject } from '../components/generated/MissingProject'
import { WhitePaper } from '../components/WhitePaper'
import { projects } from '../content/projects'

export const Route = createFileRoute('/work/$slug')({ component: WorkDetailPage })

function WorkDetailPage() {
  const { slug } = Route.useParams()
  const project = projects.find((item) => item.slug === slug)

  if (!project) return <MissingProject />

  return (
    <>
      <InteriorCourt title={project.title} page="work" />
      {project.slug === 'dougmar-ch' ? <WhitePaper /> : <CaseStudy project={project} />}
    </>
  )
}
