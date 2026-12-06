import { createFileRoute } from '@tanstack/react-router'
import { AboutCapabilities } from '../components/generated/AboutCapabilities'
import { AboutHeader } from '../components/generated/AboutHeader'
import { AboutPersonal } from '../components/generated/AboutPersonal'
import { AboutTimeline } from '../components/generated/AboutTimeline'

export const Route = createFileRoute('/about')({ component: AboutPage })

function AboutPage() {
  return (
    <>
      <AboutHeader />
      <AboutTimeline />
      <AboutCapabilities />
      <AboutPersonal />
    </>
  )
}
