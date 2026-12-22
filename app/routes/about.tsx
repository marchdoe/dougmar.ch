import { createFileRoute } from '@tanstack/react-router'
import { AboutLead } from '../components/generated/AboutLead'
import { FactCard } from '../components/generated/FactCard'
import { InteriorSheet } from '../components/generated/InteriorSheet'
import { PositionsPlayed } from '../components/generated/PositionsPlayed'
import { RosterTable } from '../components/generated/RosterTable'

export const Route = createFileRoute('/about')({ component: AboutPage })

function AboutPage() {
  return (
    <InteriorSheet title="About">
      <AboutLead />
      <RosterTable />
      <PositionsPlayed />
      <FactCard />
    </InteriorSheet>
  )
}
