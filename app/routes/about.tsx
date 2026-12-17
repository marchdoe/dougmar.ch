import { createFileRoute } from '@tanstack/react-router'
import { CapabilitiesSection } from '../components/generated/CapabilitiesSection'
import { ClosingPlayer } from '../components/generated/ClosingPlayer'
import { InteriorHead } from '../components/generated/InteriorHead'
import { RecordSection } from '../components/generated/RecordSection'
import { TimelineSection } from '../components/generated/TimelineSection'
import { identity } from '../content/about'

export const Route = createFileRoute('/about')({ component: AboutPage })

function AboutPage() {
  return (
    <>
      <InteriorHead title="Doug March" strip={identity.role} statement={identity.statement} />
      <TimelineSection />
      <CapabilitiesSection />
      <RecordSection />
      <ClosingPlayer />
    </>
  )
}
