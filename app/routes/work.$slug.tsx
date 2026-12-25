import { createFileRoute } from '@tanstack/react-router'
import { CaseStudy } from '../components/generated/CaseStudy'
import { ParcelHead } from '../components/generated/ParcelHead'
import { EMERALD, skinFor } from '../components/generated/skins'
import { WhitePaper } from '../components/WhitePaper'
import { projects } from '../content/projects'

export const Route = createFileRoute('/work/$slug')({ component: WorkDetailPage })

function WorkDetailPage() {
  const { slug } = Route.useParams()
  const project = projects.find((entry) => entry.slug === slug)

  if (!project) return <ParcelHead title="Project not found" skin={EMERALD} />

  return (
    <>
      <ParcelHead
        title={project.title}
        skin={skinFor(project.slug)}
        bow={project.slug === 'spaceman'}
      />
      {project.slug === 'dougmar-ch' ? <WhitePaper /> : <CaseStudy project={project} />}
    </>
  )
}
