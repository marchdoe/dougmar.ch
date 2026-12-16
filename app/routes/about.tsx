import { createFileRoute } from '@tanstack/react-router'
import { AboutIntro } from '../components/generated/AboutIntro'
import { AboutPanels } from '../components/generated/AboutPanels'
import { Floor } from '../components/generated/Floor'
import { NameBanner } from '../components/generated/NameBanner'
import { Rafters } from '../components/generated/Rafters'
import { TimelinePennants } from '../components/generated/TimelinePennants'
import { identity } from '../content/about'

export const Route = createFileRoute('/about')({ component: AboutPage })

function AboutPage() {
  return (
    <>
      <Rafters>
        <NameBanner eyebrow="Ashburn, Virginia" lines={['About']} role={identity.role} />
        <TimelinePennants />
      </Rafters>
      <Floor>
        <AboutIntro />
        <AboutPanels />
      </Floor>
    </>
  )
}
