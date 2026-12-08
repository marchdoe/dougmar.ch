import { createFileRoute } from '@tanstack/react-router'
import { AboutBody } from '../components/generated/AboutBody'
import { AboutIntro } from '../components/generated/AboutIntro'

export const Route = createFileRoute('/about')({ component: AboutPage })

function AboutPage() {
  return (
    <>
      <AboutIntro />
      <AboutBody />
    </>
  )
}
