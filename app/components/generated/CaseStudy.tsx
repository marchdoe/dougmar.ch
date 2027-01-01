import { CaseFacts } from './CaseFacts'
import { CaseLinks } from './CaseLinks'
import { ClientGrid } from './ClientGrid'
import type { CaseProject } from './months'
import { Prose } from './Prose'
import { SheetRow } from './SheetRow'

const CHAPTERS = [
  { head: 'The project', key: 'description' },
  { head: 'Problem', key: 'problem' },
  { head: 'Approach', key: 'approach' },
  { head: 'Outcome', key: 'outcome' },
] as const

export function CaseStudy({ project }: { project: CaseProject }) {
  const chapters = CHAPTERS.flatMap(({ head, key }) => {
    const text = project[key]
    return text ? [{ head, text }] : []
  })
  return (
    <>
      {chapters.map((chapter, index) => (
        <SheetRow key={chapter.head} head={chapter.head}>
          <Prose text={chapter.text} lead={index === 0} />
        </SheetRow>
      ))}
      <ClientGrid project={project} />
      <CaseFacts project={project} />
      <CaseLinks project={project} />
    </>
  )
}
