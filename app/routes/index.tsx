import { createFileRoute } from '@tanstack/react-router'
import { HomeChart } from '../components/generated/HomeChart'
import { SiteCallout } from '../components/SiteCallout'

export const Route = createFileRoute('/')({ component: HomePage })

function HomePage() {
  return (
    <>
      <HomeChart />
      <SiteCallout />
    </>
  )
}
