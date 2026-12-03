import { createFileRoute } from '@tanstack/react-router'
import { SiteCallout } from '../components/SiteCallout'
import { ClosingPlate } from '../components/generated/ClosingPlate'
import { ExperimentsIndex } from '../components/generated/ExperimentsIndex'
import { HeroPlate } from '../components/generated/HeroPlate'
import { SignalLedger } from '../components/generated/SignalLedger'
import { WorkIndex } from '../components/generated/WorkIndex'

export const Route = createFileRoute('/')({ component: HomePage })

function HomePage() {
  return (
    <>
      <HeroPlate />
      <ExperimentsIndex />
      <ClosingPlate />
      <SignalLedger />
      <WorkIndex />
      <SiteCallout />
    </>
  )
}
