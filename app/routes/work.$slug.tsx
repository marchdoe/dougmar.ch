import { createFileRoute } from '@tanstack/react-router'
import { WhitePaper } from '../components/WhitePaper'
import { CaseHero } from '../components/generated/CaseHero'
import { CaseMissing } from '../components/generated/CaseMissing'
import { CaseNarrative } from '../components/generated/CaseNarrative'
import { CaseStack } from '../components/generated/CaseStack'
import type { Project } from '../components/generated/fields'
import { projects } from '../content/projects'

export const Route = createFileRoute('/work/$slug')({ component: WorkPage })

function CaseStudy({ project }: { project: Project }) {
  return (
    <>
      <CaseNarrative project={project} />
      <CaseStack project={project} />
    </>
  )
}

function WorkPage() {
  const { slug } = Route.useParams()
  const project = projects.find((entry) => entry.slug === slug)
  if (!project) return <CaseMissing />
  return (
    <>
      <CaseHero project={project} />
      {project.slug === 'dougmar-ch' ? <WhitePaper /> : <CaseStudy project={project} />}
    </>
  )
}
