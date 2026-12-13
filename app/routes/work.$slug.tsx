import { createFileRoute } from '@tanstack/react-router'
import { WhitePaper } from '../components/WhitePaper'
import { CaseHeader } from '../components/generated/CaseHeader'
import { CaseStudy } from '../components/generated/CaseStudy'
import { InteriorFrame } from '../components/generated/InteriorFrame'
import { MissingProject } from '../components/generated/MissingProject'
import { projects } from '../content/projects'

export const Route = createFileRoute('/work/$slug')({ component: WorkDetailPage })

function WorkDetailPage() {
  const { slug } = Route.useParams()
  const project = projects.find((p) => p.slug === slug)
  if (!project) {
    return (
      <InteriorFrame>
        <MissingProject />
      </InteriorFrame>
    )
  }
  return project.slug === 'dougmar-ch' ? (
    <>
      <InteriorFrame>
        <CaseHeader project={project} />
      </InteriorFrame>
      <WhitePaper />
    </>
  ) : (
    <InteriorFrame>
      <CaseHeader project={project} />
      <CaseStudy project={project} />
    </InteriorFrame>
  )
}
