import { createFileRoute } from '@tanstack/react-router'
import { WhitePaper } from '../components/WhitePaper'
import { NameBanner } from '../components/generated/NameBanner'
import { Rafters } from '../components/generated/Rafters'
import { WorkBanner } from '../components/generated/WorkBanner'
import { WorkBody } from '../components/generated/WorkBody'
import { identity } from '../content/about'
import { projects } from '../content/projects'

export const Route = createFileRoute('/work/$slug')({ component: WorkPage })

function WorkMissing() {
  return (
    <Rafters>
      <NameBanner eyebrow="Work" lines={['Not', 'found']} role={identity.role} />
    </Rafters>
  )
}

function WorkPage() {
  const { slug } = Route.useParams()
  const project = projects.find((p) => p.slug === slug)
  if (!project) return <WorkMissing />
  return (
    <>
      <WorkBanner project={project} />
      {project.slug === 'dougmar-ch' ? <WhitePaper /> : <WorkBody project={project} />}
    </>
  )
}
