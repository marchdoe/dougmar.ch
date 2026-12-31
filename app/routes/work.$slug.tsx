import { createFileRoute } from '@tanstack/react-router'
import { BarPage } from '../components/generated/BarPage'
import { BarTitle } from '../components/generated/BarTitle'
import { CaseStudy } from '../components/generated/CaseStudy'
import { ClientBand } from '../components/generated/ClientBand'
import { MissingProject } from '../components/generated/MissingProject'
import { NextProject } from '../components/generated/NextProject'
import { OtherProjects } from '../components/generated/OtherProjects'
import { WhitePaper } from '../components/WhitePaper'
import { projects } from '../content/projects'

export const Route = createFileRoute('/work/$slug')({ component: WorkDetailPage })

function WorkDetailPage() {
  const { slug } = Route.useParams()
  const project = projects.find((p) => p.slug === slug)
  if (!project) return <MissingProject />

  return (
    <>
      <BarPage figure={project.year} heading={<BarTitle title={project.title} />}>
        {project.slug === 'dougmar-ch' ? (
          <OtherProjects slug={project.slug} />
        ) : (
          <CaseStudy project={project} />
        )}
      </BarPage>
      {project.slug === 'dougmar-ch' ? (
        <WhitePaper />
      ) : (
        <ClientBand clients={project.clients ?? []} />
      )}
      <NextProject slug={project.slug} />
    </>
  )
}
