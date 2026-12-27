import { createFileRoute } from '@tanstack/react-router'
import { HangingMobile } from '../components/generated/HangingMobile'
import { SiteCallout } from '../components/SiteCallout'

export const Route = createFileRoute('/')({ component: HomePage })

function HomePage() {
  return (
    <>
      <HangingMobile />
      <SiteCallout />
    </>
  )
}
