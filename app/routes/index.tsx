import { createFileRoute } from '@tanstack/react-router'
import { HomeHero } from '../components/generated/HomeHero'
import { Legend } from '../components/generated/Legend'
import { SiteCallout } from '../components/SiteCallout'

export const Route = createFileRoute('/')({ component: HomePage })

function HomePage() {
  return (
    <>
      <HomeHero />
      <Legend />
      <SiteCallout />
    </>
  )
}
