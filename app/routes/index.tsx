import { createFileRoute } from '@tanstack/react-router'
import { SiteCallout } from '../components/SiteCallout'
import { InTheHunt } from '../components/generated/InTheHunt'
import { ScoreHero } from '../components/generated/ScoreHero'
import { SignalStrip } from '../components/generated/SignalStrip'
import { WorkIndex } from '../components/generated/WorkIndex'

export const Route = createFileRoute('/')({ component: HomePage })

function HomePage() {
  return (
    <>
      <ScoreHero />
      <InTheHunt />
      <SignalStrip />
      <WorkIndex />
      <SiteCallout />
    </>
  )
}
