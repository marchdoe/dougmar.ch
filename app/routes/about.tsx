import { createFileRoute } from '@tanstack/react-router'
import { AboutLedger } from '../components/generated/AboutLedger'
import { AboutPlate } from '../components/generated/AboutPlate'
import { CapabilitiesBand } from '../components/generated/CapabilitiesBand'
import { TimelineLedger } from '../components/generated/TimelineLedger'

export const Route = createFileRoute('/about')({ component: AboutPage })

function AboutPage() {
  return (
    <>
      <AboutPlate />
      <TimelineLedger />
      <CapabilitiesBand />
      <AboutLedger />
    </>
  )
}
