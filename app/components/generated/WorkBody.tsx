import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'
import { CaseFacts } from './CaseFacts'
import { ClientTiles } from './ClientTiles'

type Project = (typeof projects)[number]
type Part = { head: string; body?: string }

const wrap = css({
  paddingTop: '8px',
  paddingInline: { base: '16px', md: '24px', xl: '48px' },
  paddingBottom: { base: '56px', md: '72px', xl: '88px' },
})

const rail = css({
  borderLeft: '2px solid',
  borderLeftColor: 'borderStrong',
  paddingLeft: { base: '16px', md: '24px', xl: '32px' },
  minWidth: '0',
})

const standfirst = css({
  fontFamily: 'display',
  fontWeight: 'bold',
  textStyle: 'md',
  lineHeight: '1.4',
  maxWidth: '40ch',
  color: 'text',
})

const h2 = css({
  fontFamily: 'display',
  fontWeight: 'bold',
  textStyle: 'xl',
  color: 'text',
  marginTop: '6',
  marginBottom: '4',
})

const body = css({ fontSize: '18px', lineHeight: '1.6', maxWidth: '60ch', color: 'text' })

function CaseNarrative({ project }: { project: Project }) {
  const parts: Part[] = [
    { head: 'Problem', body: project.problem },
    { head: 'Approach', body: project.approach },
    { head: 'Outcome', body: project.outcome },
  ].filter((p) => Boolean(p.body))
  return (
    <>
      {parts.map((p) => (
        <section key={p.head}>
          <h2 className={h2}>{p.head}</h2>
          <p className={body}>{p.body}</p>
        </section>
      ))}
    </>
  )
}

export function WorkBody({ project }: { project: Project }) {
  return (
    <div className={wrap}>
      <div className={rail}>
        {project.description ? <p className={standfirst}>{project.description}</p> : null}
        <CaseNarrative project={project} />
        <ClientTiles clients={project.clients ?? []} />
        <CaseFacts project={project} />
      </div>
    </div>
  )
}
