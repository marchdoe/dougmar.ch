import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'
import { ClientWall } from './ClientWall'
import { FactsPanel } from './FactsPanel'
import { NextRun } from './NextRun'
import { SectionHead, Snow } from './Snow'

type Project = (typeof projects)[number]

const layout = css({
  display: 'grid',
  gridTemplateColumns: { base: 'minmax(0, 1fr)', xl: 'minmax(0, 1fr) 380px' },
  columnGap: '64px',
  rowGap: '48px',
})

// The heading track is as wide as the longest heading, and every chapter shares
// it through subgrid, so a heading can never print over the copy beside it.
const story = css({
  gridColumn: { xl: '1' },
  gridRow: { xl: '1' },
  minWidth: '0',
  display: 'grid',
  gridTemplateColumns: { base: 'minmax(0, 1fr)', xl: 'max-content minmax(0, 1fr)' },
  alignContent: 'start',
  columnGap: '40px',
  rowGap: { base: '48px', xl: '64px' },
})

const chapter = css({
  gridColumn: '1 / -1',
  display: 'grid',
  gridTemplateColumns: { base: 'minmax(0, 1fr)', xl: 'subgrid' },
  columnGap: '40px',
  rowGap: '16px',
  paddingTop: { xl: '24px' },
  borderTopWidth: { base: '0px', xl: '1px' },
  borderTopStyle: 'solid',
  borderTopColor: 'fieldBorder',
})

const prose = css({
  minWidth: '0',
  maxWidth: '52ch',
  fontSize: '18px',
  lineHeight: '1.55',
  '& p': { margin: '0' },
  '& p + p': { marginTop: '16px' },
})

function Chapter({ title, body }: { title: string; body: string }) {
  return (
    <section className={chapter}>
      <SectionHead>{title}</SectionHead>
      <div className={prose}>
        {body.split('\n\n').map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </section>
  )
}

function chaptersFor(project: Project) {
  return [
    { title: 'Problem', body: project.problem ?? '' },
    { title: 'Approach', body: project.approach ?? '' },
    { title: 'Outcome', body: project.outcome ?? '' },
  ].filter((entry) => entry.body !== '')
}

export function CaseStudy({ project }: { project: Project }) {
  return (
    <>
      <Snow>
        <div className={layout}>
          <FactsPanel project={project} />
          <div className={story}>
            {chaptersFor(project).map((entry) => (
              <Chapter key={entry.title} title={entry.title} body={entry.body} />
            ))}
          </div>
        </div>
      </Snow>
      {project.clients?.length ? <ClientWall clients={project.clients} /> : null}
      <NextRun slug={project.slug} />
    </>
  )
}
