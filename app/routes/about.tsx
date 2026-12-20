import { createFileRoute } from '@tanstack/react-router'
import { AboutIntro } from '../components/generated/AboutIntro'
import { CapabilitiesPlate } from '../components/generated/CapabilitiesPlate'
import { PersonalList } from '../components/generated/PersonalList'
import { TimelineSection } from '../components/generated/TimelineSection'

export const Route = createFileRoute('/about')({ component: AboutPage })

function AboutPage() {
  return (
    <>
      <AboutIntro />
      <TimelineSection />
      <CapabilitiesPlate />
      <PersonalList />
    </>
  )
}
