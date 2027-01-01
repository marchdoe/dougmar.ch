import { createFileRoute } from '@tanstack/react-router'
import { css } from '../../styled-system/css'
import { FebruarySheet } from '../components/generated/FebruarySheet'
import { JanuarySheet } from '../components/generated/JanuarySheet'
import { MarchSheet } from '../components/generated/MarchSheet'
import { projectMonths } from '../components/generated/months'
import { ProjectSheet } from '../components/generated/ProjectSheet'
import { SpringSheet } from '../components/generated/SpringSheet'
import { TodayBand } from '../components/generated/TodayBand'
import { SiteCallout } from '../components/SiteCallout'

export const Route = createFileRoute('/')({ component: HomePage })

const year = css({
  display: 'grid',
  gridTemplateColumns: {
    base: 'minmax(0, 1fr) minmax(0, 1fr)',
    xl: 'repeat(12, minmax(0, 1fr))',
  },
})

function HomePage() {
  return (
    <>
      <div className={year}>
        <JanuarySheet />
        <FebruarySheet />
        <MarchSheet />
        <TodayBand />
        <SpringSheet />
        {projectMonths.map((month) => (
          <ProjectSheet key={month.slug} month={month} />
        ))}
      </div>
      <SiteCallout />
    </>
  )
}
