import { createFileRoute } from '@tanstack/react-router'
import { AboutFacts } from '../components/generated/AboutFacts'
import { AboutHead } from '../components/generated/AboutHead'
import { ProofEnd } from '../components/generated/ProofEnd'
import { TimelineTable } from '../components/generated/TimelineTable'

export const Route = createFileRoute('/about')({ component: AboutPage })

function AboutPage() {
  return (
    <>
      <AboutHead />
      <TimelineTable />
      <AboutFacts />
      <ProofEnd />
    </>
  )
}
