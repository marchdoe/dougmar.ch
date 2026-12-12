import { createFileRoute } from '@tanstack/react-router'
import { identity, personal } from '../content/about'
import { capabilities, education, timeline } from '../content/timeline'
import { CellGroup } from '../components/generated/CellGroup'
import { RevisionTable } from '../components/generated/RevisionTable'
import { SectionHead } from '../components/generated/SectionHead'
import { SheetFrame } from '../components/generated/SheetFrame'
import { SheetHead } from '../components/generated/SheetHead'
import { SheetIntro } from '../components/generated/SheetIntro'

export const Route = createFileRoute('/about')({ component: AboutPage })

const headCells = [
  { label: 'Name', value: identity.name },
  { label: 'Discipline', value: identity.role },
  { label: 'Sheet', value: '3 of 3' },
]

const statement = [{ label: 'Statement', text: identity.statement }]

const capabilityCells = capabilities.map((c, i) => ({
  label: `Capability ${String(i + 1).padStart(2, '0')}`,
  value: c,
}))

const educationCells = [
  { label: 'School', value: education.school },
  { label: 'Degree', value: education.degree },
  { label: 'Concentration', value: education.concentration },
  { label: 'Years', value: education.years },
]

const personalCells = [
  { label: 'Holes in one', value: String(personal.holesInOne) },
  { label: 'Sport', value: personal.sport },
  { label: 'Teams', value: personal.teams.join(', ') },
  { label: 'Current focus', value: personal.currentFocus },
]

function AboutPage() {
  return (
    <SheetFrame>
      <SheetHead title="About" sheetLabel="Sheet 3 of 3" cells={headCells} />
      <SheetIntro notes={statement} />
      <SectionHead title="Revisions" meta={`${timeline.length} entries`} />
      <RevisionTable entries={timeline} />
      <SectionHead title="Capabilities" meta={`${capabilities.length} items`} />
      <CellGroup items={capabilityCells} />
      <SectionHead title="Education" />
      <CellGroup items={educationCells} />
      <SectionHead title="Personal" />
      <CellGroup items={personalCells} />
    </SheetFrame>
  )
}
