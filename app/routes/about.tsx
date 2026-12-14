import { createFileRoute } from '@tanstack/react-router'
import { AboutBack } from '../components/generated/AboutBack'
import { AboutFront } from '../components/generated/AboutFront'
import { PageTable } from '../components/generated/PageTable'

export const Route = createFileRoute('/about')({ component: AboutPage })

function AboutPage() {
  return (
    <main>
      <PageTable>
        <AboutFront />
        <AboutBack />
      </PageTable>
    </main>
  )
}
