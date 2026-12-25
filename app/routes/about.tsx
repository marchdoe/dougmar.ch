import { createFileRoute } from '@tanstack/react-router'
import { AboutIntro } from '../components/generated/AboutIntro'
import { AboutTags } from '../components/generated/AboutTags'
import { JobStack } from '../components/generated/JobStack'
import { ParcelHead } from '../components/generated/ParcelHead'
import { EMERALD } from '../components/generated/skins'
import { identity } from '../content/about'

export const Route = createFileRoute('/about')({ component: AboutPage })

function AboutPage() {
  return (
    <>
      <ParcelHead title={identity.name} skin={EMERALD} />
      <main>
        <AboutIntro />
        <JobStack />
        <AboutTags />
      </main>
    </>
  )
}
