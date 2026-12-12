import { CellGroup } from './CellGroup'
import { ClientGrid } from './ClientGrid'
import { OutboundLinks } from './OutboundLinks'
import { SectionHead } from './SectionHead'
import { SheetFrame } from './SheetFrame'
import { SheetHead } from './SheetHead'
import { SheetIntro } from './SheetIntro'
import { caseLinks, caseMeta, caseNotes } from './caseData'
import { type Project, parts } from './parts'

function StackSection({ stack }: { stack: string[] }) {
  if (stack.length === 0) return null
  const items = stack.map((s, i) => ({
    label: `Layer ${String(i + 1).padStart(2, '0')}`,
    value: s,
  }))
  return (
    <>
      <SectionHead title="Stack" meta={`${stack.length} parts`} />
      <CellGroup items={items} />
    </>
  )
}

export function CaseStudy({ project, n }: { project: Project; n: number }) {
  return (
    <SheetFrame>
      <SheetHead
        title={project.title}
        sheetLabel={`Part ${n} of ${parts.length}`}
        cells={caseMeta(project, n)}
        compact
      />
      <SheetIntro notes={caseNotes(project)} />
      <StackSection stack={project.stack ?? []} />
      <ClientGrid clients={project.clients ?? []} />
      <OutboundLinks links={caseLinks(project)} />
    </SheetFrame>
  )
}
