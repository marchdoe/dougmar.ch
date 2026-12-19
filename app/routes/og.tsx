import { createFileRoute } from '@tanstack/react-router'
import { OgCard } from '../components/generated/OgCard'

export const Route = createFileRoute('/og')({ component: OgPage })

function OgPage() {
  return <OgCard />
}
