import { createFileRoute } from '@tanstack/react-router'
import { SiteCallout } from '../components/SiteCallout'
import { HeroGrid } from '../components/generated/HeroGrid'
import { HeroPhrase, HeroPlate } from '../components/generated/HeroPlate'
import { SignalStratum } from '../components/generated/SignalStratum'
import { WorkIndex } from '../components/generated/WorkIndex'
import { experiments, featuredProject, selectedWork } from '../content/projects'

export const Route = createFileRoute('/')({ component: HomePage })

function HomePage() {
  return (
    <>
      <HeroGrid
        label="Today's signals"
        plate={featuredProject ? <HeroPlate project={featuredProject} /> : <HeroPhrase />}
        stratum={<SignalStratum />}
      />
      <WorkIndex selected={selectedWork} experiments={experiments} />
      <SiteCallout />
    </>
  )
}
