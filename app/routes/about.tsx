import { createFileRoute } from '@tanstack/react-router'
import { AboutBody } from '../components/generated/AboutBody'
import { PageTitle } from '../components/generated/PageTitle'
import { identity } from '../content/about'

export const Route = createFileRoute('/about')({ component: AboutPage })

function AboutPage() {
  return (
    <>
      <PageTitle title="About">{identity.role}</PageTitle>
      <AboutBody />
    </>
  )
}
