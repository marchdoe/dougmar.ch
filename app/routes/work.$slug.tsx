import { createFileRoute } from '@tanstack/react-router'
import { projects } from '../content/projects'
import { CaseBody } from '../components/generated/CaseBody'
import { CaseMasthead } from '../components/generated/CaseMasthead'
import { CaseMissing } from '../components/generated/CaseMissing'
import { WhitePaper } from '../components/WhitePaper'

export const Route = createFileRoute('/work/$slug')({ component: WorkPage })

function WorkPage() {
  const { slug } = Route.useParams()
  const project = projects.find((p) => p.slug === slug)
  if (!project) return <CaseMissing />
  return (
    <>
      <CaseMasthead project={project} />
      {project.slug === 'dougmar-ch' ? <WhitePaper /> : <CaseBody project={project} />}
    </>
  )
}
