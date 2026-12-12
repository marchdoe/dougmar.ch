import { createFileRoute } from '@tanstack/react-router'
import { css } from '../../styled-system/css'
import { WhitePaper } from '../components/WhitePaper'
import { CaseStudy } from '../components/generated/CaseStudy'
import { SheetFrame } from '../components/generated/SheetFrame'
import { SheetHead } from '../components/generated/SheetHead'
import { SheetIntro } from '../components/generated/SheetIntro'
import { SheetNav, interiorSheets } from '../components/generated/SheetNav'
import { caseMeta } from '../components/generated/caseData'
import { findProject, partNumber, parts } from '../components/generated/parts'

export const Route = createFileRoute('/work/$slug')({ component: WorkPage })

const navRow = css({ gridColumn: '1 / -1' })

const missingNote = [
  {
    label: 'Note',
    text: 'No part on the list carries this name. The full parts list is on the index sheet.',
  },
]

function MissingSheet() {
  return (
    <SheetFrame>
      <SheetHead title="Part not found" sheetLabel="Sheet 2" cells={[]} compact />
      <SheetIntro notes={missingNote} />
    </SheetFrame>
  )
}

function WorkPage() {
  const { slug } = Route.useParams()
  const project = findProject(slug)
  if (!project) return <MissingSheet />
  const n = partNumber(slug)
  if (project.slug === 'dougmar-ch') {
    return (
      <>
        <SheetFrame>
          <SheetHead
            title={project.title}
            sheetLabel={`Part ${n} of ${parts.length}`}
            cells={caseMeta(project, n)}
            compact
          />
          <SheetNav sheets={interiorSheets} className={navRow} across />
        </SheetFrame>
        <WhitePaper />
      </>
    )
  }
  return <CaseStudy project={project} n={n} />
}
