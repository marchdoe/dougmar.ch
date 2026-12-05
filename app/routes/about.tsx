import { createFileRoute } from '@tanstack/react-router'
import { AboutBand } from '../components/generated/AboutBand'
import { CapabilityList } from '../components/generated/CapabilityList'
import { EducationIndex } from '../components/generated/EducationIndex'
import { PersonalStrip } from '../components/generated/PersonalStrip'
import { TimelineList } from '../components/generated/TimelineList'

export const Route = createFileRoute('/about')({ component: AboutPage })

function AboutPage() {
  return (
    <>
      <AboutBand />
      <TimelineList />
      <CapabilityList />
      <EducationIndex />
      <PersonalStrip />
    </>
  )
}
