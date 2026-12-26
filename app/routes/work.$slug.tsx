import { createFileRoute } from '@tanstack/react-router'
import { CaseStudy } from '../components/generated/CaseStudy'
import { InnerSky } from '../components/generated/InnerSky'
import { MissingRun } from '../components/generated/MissingRun'
import { RunTitle } from '../components/generated/RunTitle'
import { WhitePaper } from '../components/WhitePaper'
import { projects } from '../content/projects'

export const Route = createFileRoute('/work/$slug')({ component: WorkDetailPage })

function WorkDetailPage() {
  const { slug } = Route.useParams()
  const project = projects.find((entry) => entry.slug === slug)
  if (!project) return <MissingRun />
  return (
    <>
      <InnerSky current="work" />
      <RunTitle project={project} />
      {project.slug === 'dougmar-ch' ? <WhitePaper /> : <CaseStudy project={project} />}
    </>
  )
}
