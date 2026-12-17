import { createFileRoute } from '@tanstack/react-router'
import { ChapterGrid } from '../components/generated/ChapterGrid'
import { HeroFrame } from '../components/generated/HeroFrame'
import { SiteCallout } from '../components/SiteCallout'

export const Route = createFileRoute('/')({ component: HomePage })

function HomePage() {
  return (
    <>
      <HeroFrame />
      <ChapterGrid />
      <SiteCallout />
    </>
  )
}
