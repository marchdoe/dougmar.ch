import { createFileRoute } from '@tanstack/react-router'
import { AboutIntro } from '../components/generated/AboutIntro'
import { CapabilitiesPanel } from '../components/generated/CapabilitiesPanel'
import { EducationBlock } from '../components/generated/EducationBlock'
import { PaperField } from '../components/generated/PaperField'
import { PersonalMeta } from '../components/generated/PersonalMeta'
import { Reveal } from '../components/generated/Reveal'
import { TimelineSection } from '../components/generated/TimelineSection'

export const Route = createFileRoute('/about')({ component: AboutPage })

function AboutPage() {
  return (
    <PaperField>
      <AboutIntro />
      <Reveal>
        <TimelineSection />
      </Reveal>
      <Reveal>
        <CapabilitiesPanel />
      </Reveal>
      <Reveal>
        <EducationBlock />
      </Reveal>
      <Reveal>
        <PersonalMeta />
      </Reveal>
    </PaperField>
  )
}
