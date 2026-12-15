import { createFileRoute } from '@tanstack/react-router'
import { css } from '../../styled-system/css'
import { AboutCredentials } from '../components/generated/AboutCredentials'
import { AboutIntro } from '../components/generated/AboutIntro'
import { AboutTimeline } from '../components/generated/AboutTimeline'
import { InteriorCourt } from '../components/generated/InteriorCourt'
import { PersonalFacts } from '../components/generated/PersonalFacts'
import { ThreePointLine } from '../components/generated/ThreePointLine'

export const Route = createFileRoute('/about')({ component: AboutPage })

function AboutPage() {
  return (
    <>
      <InteriorCourt title="About" page="about" />
      <div className={css({ bg: 'surface' })}>
        <AboutIntro />
        <AboutTimeline />
        <AboutCredentials />
      </div>
      <ThreePointLine />
      <PersonalFacts />
    </>
  )
}
