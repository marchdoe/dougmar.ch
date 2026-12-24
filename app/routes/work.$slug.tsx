import { createFileRoute } from '@tanstack/react-router'
import { projects } from '../content/projects'
import { CaseBody } from '../components/generated/CaseBody'
import { CaseClients } from '../components/generated/CaseClients'
import { CaseMissing } from '../components/generated/CaseMissing'
import { CaseTitle } from '../components/generated/CaseTitle'
import { ProofEnd } from '../components/generated/ProofEnd'
import { WhitePaper } from '../components/WhitePaper'

export const Route = createFileRoute('/work/$slug')({ component: WorkPage })

function WorkPage() {
  const { slug } = Route.useParams()
  const project = projects.find((p) => p.slug === slug)
  if (!project) {
    return (
      <>
        <CaseMissing />
        <ProofEnd />
      </>
    )
  }
  if (project.slug === 'dougmar-ch') {
    return (
      <>
        <CaseTitle project={project} />
        <WhitePaper />
        <ProofEnd />
      </>
    )
  }
  return (
    <>
      <CaseTitle project={project} />
      <CaseBody project={project} />
      <CaseClients project={project} />
      <ProofEnd />
    </>
  )
}
