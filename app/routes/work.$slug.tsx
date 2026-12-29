import { createFileRoute } from '@tanstack/react-router'
import { CaseStudy } from '../components/generated/CaseStudy'
import { PanelHeader } from '../components/generated/PanelHeader'
import { WhitePaper } from '../components/WhitePaper'
import { projects } from '../content/projects'

export const Route = createFileRoute('/work/$slug')({ component: WorkDetailPage })

/* The projects whose panel is yellow on the umbrella. The rest are indigo. */
const sunPanels = ['fishsticks', 'dougmar-ch', 'politweets']

function WorkDetailPage() {
  const { slug } = Route.useParams()
  const project = projects.find((candidate) => candidate.slug === slug)
  if (!project) {
    return <PanelHeader tone="ink" title="Not found" deck="No project at this address" />
  }
  return (
    <>
      <PanelHeader
        tone={sunPanels.includes(project.slug) ? 'sun' : 'ink'}
        title={project.title}
        deck={`${project.type}, ${project.year}`}
      />
      {project.slug === 'dougmar-ch' ? <WhitePaper /> : <CaseStudy project={project} />}
    </>
  )
}
