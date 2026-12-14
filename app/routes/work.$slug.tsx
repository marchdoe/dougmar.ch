import { createFileRoute } from '@tanstack/react-router'
import { WhitePaper } from '../components/WhitePaper'
import { CaseStudy } from '../components/generated/CaseStudy'
import { NotFound } from '../components/generated/NotFound'
import { PageTable } from '../components/generated/PageTable'
import { WorkFront } from '../components/generated/WorkFront'
import { projects } from '../content/projects'

export const Route = createFileRoute('/work/$slug')({ component: WorkPage })

function WorkPage() {
  const { slug } = Route.useParams()
  const project = projects.find((p) => p.slug === slug)
  if (!project) return <NotFound />
  return (
    <main>
      <PageTable>
        <WorkFront project={project} />
      </PageTable>
      {project.slug === 'dougmar-ch' ? (
        <WhitePaper />
      ) : (
        <PageTable>
          <CaseStudy project={project} />
        </PageTable>
      )}
    </main>
  )
}
