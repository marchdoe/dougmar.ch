import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'
import { ClientGrid } from './ClientGrid'
import { StackCard } from './StackCard'

type Proj = (typeof projects)[number]

const grid = css({
  display: 'grid',
  gridTemplateColumns: { base: '1fr', md: 'repeat(2, minmax(0, 1fr))' },
  columnGap: '48px',
})

const head = css({
  fontFamily: 'display',
  fontWeight: 'bold',
  textStyle: 'xl',
  marginTop: '48px',
  marginBottom: '16px',
  paddingBottom: '10px',
  borderBottomStyle: 'solid',
  borderBottomWidth: '3px',
  borderBottomColor: 'borderStrong',
  color: 'text',
})

const body = css({
  fontSize: '18px',
  lineHeight: '1.55',
  maxWidth: '48ch',
  color: 'text',
})

export function CaseBody({ project }: { project: Proj }) {
  const sections = [
    { label: 'Overview', body: project.description },
    { label: 'Problem', body: project.problem },
    { label: 'Approach', body: project.approach },
    { label: 'Outcome', body: project.outcome },
  ].filter((s) => Boolean(s.body))
  return (
    <div>
      <div className={grid}>
        {sections.map((s) => (
          <section key={s.label} className={css({ minWidth: '0' })}>
            <h2 className={head}>{s.label}</h2>
            <p className={body}>{s.body}</p>
          </section>
        ))}
      </div>
      <ClientGrid clients={project.clients} />
      <StackCard project={project} />
    </div>
  )
}
