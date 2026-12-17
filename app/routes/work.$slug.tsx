import { createFileRoute } from '@tanstack/react-router'
import { CaseStudy } from '../components/generated/CaseStudy'
import { type ProjectRecord, chapterNumber } from '../components/generated/chapters'
import { ClosingPlayer } from '../components/generated/ClosingPlayer'
import { InteriorHead } from '../components/generated/InteriorHead'
import { WhitePaper } from '../components/WhitePaper'
import { projects } from '../content/projects'

export const Route = createFileRoute('/work/$slug')({ component: WorkPage })

function WorkPage() {
  const { slug } = Route.useParams()
  const project = projects.find((p) => p.slug === slug)
  return project ? <ProjectPage project={project} /> : <MissingPage />
}

function ProjectPage({ project }: { project: ProjectRecord }) {
  const strip = [String(project.type), String(project.year)].filter(Boolean).join(' · ')
  return (
    <>
      <InteriorHead title={project.title} strip={strip} chapter={chapterNumber(project.slug)} />
      {project.slug === 'dougmar-ch' ? <WhitePaper /> : <CaseStudy project={project} />}
      <ClosingPlayer />
    </>
  )
}

function MissingPage() {
  return (
    <>
      <InteriorHead title="Not found" strip="No chapter at this address" />
      <ClosingPlayer />
    </>
  )
}
