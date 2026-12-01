import { createFileRoute } from '@tanstack/react-router'
import { SiteCallout } from '../components/SiteCallout'
import { HeroField } from '../components/generated/HeroField'
import { SignalStrip } from '../components/generated/SignalStrip'
import { WorkIndex } from '../components/generated/WorkIndex'

export const Route = createFileRoute('/')({ component: HomePage })

function HomePage() {
  return (
    <>
      <HeroField />
      <SignalStrip />
      <WorkIndex />
      <SiteCallout />
    </>
  )
}
