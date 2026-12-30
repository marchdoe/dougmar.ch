import { createFileRoute } from '@tanstack/react-router'
import { css } from '../../styled-system/css'
import { BlueLine } from '../components/generated/BlueLine'
import { FarEnd } from '../components/generated/FarEnd'
import { Ice } from '../components/generated/Ice'
import { NameCircles } from '../components/generated/NameCircles'
import { NeutralZone } from '../components/generated/NeutralZone'
import { RoleStatement } from '../components/generated/RoleStatement'
import { SiteCallout } from '../components/SiteCallout'
import { projects } from '../content/projects'

export const Route = createFileRoute('/')({ component: HomePage })

// Each project has a fixed spot on the ice, so they are picked by slug.
function pick(slugs: string[]) {
  return slugs.flatMap((slug) => projects.filter((project) => project.slug === slug))
}

const neutralSpots = pick(['fishsticks', '15th-club'])
const farCircles = pick(['dougmar-ch', 'teeturn'])
const farCorners = pick(['politweets', 'twittertale'])

function HomePage() {
  return (
    <>
      <Ice home>
        <NameCircles />
        <RoleStatement />
        <BlueLine />
        <NeutralZone spots={neutralSpots} />
        <BlueLine />
        <FarEnd circles={farCircles} corners={farCorners} />
      </Ice>
      <div
        className={css({
          marginTop: { base: '24px', xl: '32px' },
          marginInline: { base: '-12px', xl: '-22px' },
        })}
      >
        <SiteCallout />
      </div>
    </>
  )
}
