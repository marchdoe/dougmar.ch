import { createFileRoute } from '@tanstack/react-router'
import { CaseBody } from '../components/generated/CaseBody'
import { CaseHead } from '../components/generated/CaseHead'
import { InteriorMasthead } from '../components/generated/InteriorMasthead'
import { NotFoundStory } from '../components/generated/NotFoundStory'
import type { CaseItem } from '../components/generated/shared'
import { WhitePaper } from '../components/WhitePaper'
import { projects } from '../content/projects'

export const Route = createFileRoute('/work/$slug')({ component: WorkPage })

function CaseView({ project }: { project: CaseItem }) {
  return (
    <>
      <CaseHead project={project} />
      {project.slug === 'dougmar-ch' ? <WhitePaper /> : <CaseBody project={project} />}
    </>
  )
}

function WorkPage() {
  const { slug } = Route.useParams()
  const project = projects.find((p) => p.slug === slug)
  return (
    <>
      <InteriorMasthead page="Work" />
      {project ? <CaseView project={project} /> : <NotFoundStory />}
    </>
  )
}
