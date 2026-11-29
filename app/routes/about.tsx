import { createFileRoute } from '@tanstack/react-router'
import { AboutIndex } from '../components/generated/AboutIndex'
import { AboutMasthead } from '../components/generated/AboutMasthead'
import { CapabilityList } from '../components/generated/CapabilityList'
import { CareerLedger } from '../components/generated/CareerLedger'

export const Route = createFileRoute('/about')({ component: AboutPage })

function AboutPage() {
  return (
    <>
      <AboutMasthead />
      <CareerLedger />
      <CapabilityList />
      <AboutIndex />
    </>
  )
}
