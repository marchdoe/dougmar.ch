import { createFileRoute } from '@tanstack/react-router'
import { AboutIntro } from '../components/generated/AboutIntro'
import { BlueLine } from '../components/generated/BlueLine'
import { CareerTimeline } from '../components/generated/CareerTimeline'
import { PageTitle } from '../components/generated/PageTitle'
import { PersonalFacts } from '../components/generated/PersonalFacts'
import { SkillsAndSchool } from '../components/generated/SkillsAndSchool'
import { identity } from '../content/about'

export const Route = createFileRoute('/about')({ component: AboutPage })

function AboutPage() {
  return (
    <article data-page="about">
      <PageTitle>{`About ${identity.name}`}</PageTitle>
      <AboutIntro />
      <BlueLine />
      <CareerTimeline />
      <SkillsAndSchool />
      <PersonalFacts />
    </article>
  )
}
