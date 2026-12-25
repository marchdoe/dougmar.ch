import { css } from '../../../styled-system/css'
import { chaptersOf } from './caseData'
import type { Project } from './caseData'
import { ClientPanel } from './ClientPanel'
import { ProjectTag } from './ProjectTag'
import { StackList } from './StackList'

const page = css({
  paddingInline: 'var(--rail)',
  paddingTop: { base: '48px', md: '64px', xl: '88px' },
  paddingBottom: { base: '72px', xl: '104px' },
})

/* The tag takes the seat beside the opening chapter; the chapters after it
   pair up, so neither column runs empty. */
const grid = css({
  display: 'grid',
  gridTemplateColumns: { base: 'minmax(0, 1fr)', md: 'repeat(2, minmax(0, 1fr))' },
  alignItems: 'start',
  columnGap: { md: '40px', xl: '80px' },
  rowGap: { base: '56px', xl: '88px' },
})

const heading = css({
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: { base: '28px', xl: '36px' },
  lineHeight: '1.15',
  letterSpacing: '-0.03em',
  marginBottom: '20px',
})

const copy = css({
  maxWidth: '50ch',
  fontSize: '18px',
  lineHeight: '1.55',
  whiteSpace: 'pre-line',
})

function Chapter({ label, value }: { label: string; value: string }) {
  return (
    <section>
      <h2 className={heading}>{label}</h2>
      <p className={copy}>{value}</p>
    </section>
  )
}

export function CaseStudy({ project }: { project: Project }) {
  const chapters = chaptersOf(project)
  return (
    <main className={page}>
      <div className={grid}>
        {chapters.slice(0, 1).map((chapter) => (
          <Chapter key={chapter.label} label={chapter.label} value={chapter.value} />
        ))}
        <ProjectTag project={project} />
        {chapters.slice(1).map((chapter) => (
          <Chapter key={chapter.label} label={chapter.label} value={chapter.value} />
        ))}
      </div>
      <ClientPanel clients={project.clients ?? []} />
      <StackList items={project.stack ?? []} />
    </main>
  )
}
