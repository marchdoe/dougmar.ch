import { createFileRoute } from '@tanstack/react-router'
import { AboutPlate } from '../components/generated/AboutPlate'
import { AboutStratum } from '../components/generated/AboutStratum'
import { HeroGrid } from '../components/generated/HeroGrid'

export const Route = createFileRoute('/about')({ component: AboutPage })

function AboutPage() {
  return (
    <HeroGrid
      label="Capabilities, education and personal record"
      plate={<AboutPlate />}
      stratum={<AboutStratum />}
    />
  )
}
