import { createFileRoute } from '@tanstack/react-router'
import { SiteCallout } from '../components/SiteCallout'
import { Floor, Statement } from '../components/generated/Floor'
import { NameBanner } from '../components/generated/NameBanner'
import { Rafters } from '../components/generated/Rafters'
import { Scoreboard } from '../components/generated/Scoreboard'
import { WorkPennants } from '../components/generated/WorkPennants'
import { identity } from '../content/about'

export const Route = createFileRoute('/')({ component: HomePage })

function HomePage() {
  return (
    <>
      <Rafters>
        <NameBanner
          eyebrow="Ashburn, Virginia"
          lines={identity.name.split(' ')}
          role={identity.role}
        />
        <WorkPennants />
      </Rafters>
      <Floor>
        <Statement text={identity.statement} />
        <Scoreboard />
      </Floor>
      <SiteCallout />
    </>
  )
}
