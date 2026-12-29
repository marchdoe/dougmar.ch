import { createFileRoute } from '@tanstack/react-router'
import { ShaftStatement } from '../components/generated/ShaftStatement'
import { UmbrellaHero } from '../components/generated/UmbrellaHero'
import { SiteCallout } from '../components/SiteCallout'

export const Route = createFileRoute('/')({ component: HomePage })

function HomePage() {
  return (
    <>
      <UmbrellaHero />
      <ShaftStatement />
      <SiteCallout />
    </>
  )
}
