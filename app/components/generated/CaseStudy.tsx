import type { projects } from '../../content/projects'
import { CaseLinks, CaseMeta, ClientCells, Narrative, StackCells } from './CaseParts'
import { StockCard, Strip } from './Stock'

type P = (typeof projects)[number]

export function CaseStudy({ project }: { project: P }) {
  return (
    <StockCard>
      <Strip left={project.title} right={`${project.type}, ${project.year}`} />
      <CaseMeta project={project} />
      <Narrative project={project} />
      <StackCells stack={project.stack ?? []} />
      <ClientCells clients={project.clients ?? []} />
      <CaseLinks project={project} />
    </StockCard>
  )
}
