import { createFileRoute } from '@tanstack/react-router'
import { SiteCallout } from '../components/SiteCallout'
import { HomeMasthead } from '../components/generated/HomeMasthead'
import { WeekendScores } from '../components/generated/WeekendScores'
import { WorkIndex } from '../components/generated/WorkIndex'

export const Route = createFileRoute('/')({ component: HomePage })

function HomePage() {
  return (
    <>
      <HomeMasthead />
      <WorkIndex />
      <WeekendScores />
      <SiteCallout />
    </>
  )
}
