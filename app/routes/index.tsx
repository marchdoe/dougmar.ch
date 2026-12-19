import { createFileRoute } from '@tanstack/react-router'
import { SiteCallout } from '../components/SiteCallout'
import { SideA } from '../components/generated/SideA'
import { SideB } from '../components/generated/SideB'

export const Route = createFileRoute('/')({ component: HomePage })

function HomePage() {
  return (
    <>
      <SideA />
      <SideB />
      <SiteCallout />
    </>
  )
}
