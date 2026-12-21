import { createFileRoute } from '@tanstack/react-router'
import { AboutHero } from '../components/generated/AboutHero'
import { AboutShelves } from '../components/generated/AboutShelves'
import { StatSheet } from '../components/generated/StatSheet'

export const Route = createFileRoute('/about')({ component: AboutPage })

function AboutPage() {
  return (
    <>
      <AboutHero />
      <StatSheet />
      <AboutShelves />
    </>
  )
}
