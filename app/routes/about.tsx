import { createFileRoute } from '@tanstack/react-router'
import { AboutCapabilities } from '../components/generated/AboutCapabilities'
import { AboutFacts } from '../components/generated/AboutFacts'
import { AboutHead } from '../components/generated/AboutHead'
import { AboutTimeline } from '../components/generated/AboutTimeline'
import { InteriorMasthead } from '../components/generated/InteriorMasthead'
import { SplitGrid } from '../components/generated/SplitGrid'
import { identity, personal } from '../content/about'
import { capabilities, education, timeline } from '../content/timeline'

export const Route = createFileRoute('/about')({ component: AboutPage })

function AboutPage() {
  return (
    <>
      <InteriorMasthead page="About" />
      <AboutHead statement={identity.statement} />
      <SplitGrid
        main={
          <>
            <AboutTimeline entries={timeline} />
            <AboutCapabilities items={capabilities} />
          </>
        }
        aside={<AboutFacts personal={personal} education={education} />}
      />
    </>
  )
}
