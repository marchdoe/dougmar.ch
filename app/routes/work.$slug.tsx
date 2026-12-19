import { createFileRoute } from '@tanstack/react-router'
import { WhitePaper } from '../components/WhitePaper'
import { CaseStudy } from '../components/generated/CaseStudy'
import { MissingTrack } from '../components/generated/MissingTrack'
import { WorkHero } from '../components/generated/WorkHero'
import { findTrack } from '../components/generated/tracks'

export const Route = createFileRoute('/work/$slug')({ component: WorkPage })

function WorkPage() {
  const { slug } = Route.useParams()
  const track = findTrack(slug)
  if (!track) return <MissingTrack />
  const project = track.project
  return (
    <>
      <WorkHero track={track} />
      {project.slug === 'dougmar-ch' ? <WhitePaper /> : <CaseStudy track={track} />}
    </>
  )
}
