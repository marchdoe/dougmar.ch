import { createFileRoute } from '@tanstack/react-router'
import { FrontPage } from '../components/generated/FrontPage'
import { HomeMasthead } from '../components/generated/HomeMasthead'
import { WorkSection } from '../components/generated/WorkSection'
import { SiteCallout } from '../components/SiteCallout'
import { identity } from '../content/about'
import { experiments, featuredProject, projects, selectedWork } from '../content/projects'

export const Route = createFileRoute('/')({ component: HomePage })

function HomePage() {
  return (
    <>
      <HomeMasthead />
      <FrontPage statement={identity.statement} />
      <WorkSection
        all={projects}
        featured={featuredProject}
        selected={selectedWork}
        briefs={experiments}
      />
      <SiteCallout />
    </>
  )
}
