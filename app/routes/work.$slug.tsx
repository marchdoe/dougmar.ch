import { createFileRoute } from '@tanstack/react-router'
import { WhitePaper } from '../components/WhitePaper'
import { CaseBody } from '../components/generated/CaseBody'
import { CaseStandfirst } from '../components/generated/CaseStandfirst'
import { InteriorSheet } from '../components/generated/InteriorSheet'
import { MissingCase } from '../components/generated/MissingCase'
import { projects } from '../content/projects'

export const Route = createFileRoute('/work/$slug')({ component: CaseStudyPage })

function CaseStudyPage() {
  const { slug } = Route.useParams()
  const project = projects.find((p) => p.slug === slug)
  if (!project) return <MissingCase />
  return (
    <>
      <InteriorSheet title={project.title}>
        <CaseStandfirst project={project} />
        {project.slug === 'dougmar-ch' ? null : <CaseBody project={project} />}
      </InteriorSheet>
      {project.slug === 'dougmar-ch' ? <WhitePaper /> : null}
    </>
  )
}
