import { createFileRoute } from '@tanstack/react-router'
import { AboutStatement } from '../components/generated/AboutStatement'
import { PanelHeader } from '../components/generated/PanelHeader'
import { ShaftTimeline } from '../components/generated/ShaftTimeline'
import { SkillsAndSchool } from '../components/generated/SkillsAndSchool'
import { identity } from '../content/about'

export const Route = createFileRoute('/about')({ component: AboutPage })

function AboutPage() {
  return (
    <>
      <PanelHeader tone="sun" title={identity.name} deck={identity.role} />
      <AboutStatement />
      <ShaftTimeline />
      <SkillsAndSchool />
    </>
  )
}
