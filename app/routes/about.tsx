import { createFileRoute } from '@tanstack/react-router'
import { AboutIntro } from '../components/generated/AboutIntro'
import { AboutSkills } from '../components/generated/AboutSkills'
import { InnerSky } from '../components/generated/InnerSky'
import { PersonalFacts } from '../components/generated/PersonalFacts'
import { TimelineRun } from '../components/generated/TimelineRun'

export const Route = createFileRoute('/about')({ component: AboutPage })

function AboutPage() {
  return (
    <>
      <InnerSky current="about" />
      <AboutIntro />
      <TimelineRun />
      <AboutSkills />
      <PersonalFacts />
    </>
  )
}
