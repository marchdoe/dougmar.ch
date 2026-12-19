import { createFileRoute } from '@tanstack/react-router'
import { AboutHero } from '../components/generated/AboutHero'
import { CapabilitiesSection, CareerSection, NotesSection } from '../components/generated/AboutBody'

export const Route = createFileRoute('/about')({ component: AboutPage })

function AboutPage() {
  return (
    <>
      <AboutHero />
      <NotesSection />
      <CareerSection />
      <CapabilitiesSection />
    </>
  )
}
