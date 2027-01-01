import { createFileRoute } from '@tanstack/react-router'
import { CaseMasthead } from '../components/generated/CaseMasthead'
import { CaseStudy } from '../components/generated/CaseStudy'
import { march } from '../components/generated/months'
import { TitleSheet } from '../components/generated/TitleSheet'
import { WhitePaper } from '../components/WhitePaper'
import { identity } from '../content/about'
import { projects } from '../content/projects'

export const Route = createFileRoute('/work/$slug')({ component: WorkDetailPage })

function MissingProject() {
  return (
    <TitleSheet
      month={march}
      ground="surface"
      title="Not found"
      meta="2027"
      note={`${identity.name}, ${identity.role}`}
    />
  )
}

function WorkDetailPage() {
  const { slug } = Route.useParams()
  const project = projects.find((entry) => entry.slug === slug)
  if (!project) return <MissingProject />
  return (
    <>
      <CaseMasthead project={project} />
      {project.slug === 'dougmar-ch' ? <WhitePaper /> : <CaseStudy project={project} />}
    </>
  )
}
