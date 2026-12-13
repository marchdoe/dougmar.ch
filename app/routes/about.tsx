import { createFileRoute } from '@tanstack/react-router'
import { AboutIntro } from '../components/generated/AboutIntro'
import { CapabilitiesCard } from '../components/generated/CapabilitiesCard'
import { FactsList } from '../components/generated/FactsList'
import { InteriorFrame } from '../components/generated/InteriorFrame'
import { TimelineClues } from '../components/generated/TimelineClues'

export const Route = createFileRoute('/about')({ component: AboutPage })

function AboutPage() {
  return (
    <InteriorFrame>
      <AboutIntro />
      <TimelineClues />
      <CapabilitiesCard />
      <FactsList />
    </InteriorFrame>
  )
}
