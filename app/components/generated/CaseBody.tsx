import { css } from '../../../styled-system/css'
import { CaseNarrative } from './CaseNarrative'
import { ClientRoll } from './ClientRoll'
import { FactBox } from './FactBox'
import { type CaseItem, plain } from './shared'
import { SplitGrid } from './SplitGrid'

function BriefBody({ project }: { project: CaseItem }) {
  const link = project.externalUrl ?? project.liveUrl
  return (
    <section className={css({ paddingTop: '6', paddingBottom: '7' })}>
      {project.description ? (
        <p className={css({ textStyle: 'lede', lineHeight: '1.55', maxWidth: '48ch' })}>
          {plain(project.description)}
        </p>
      ) : null}
      {link ? (
        <a
          href={link}
          className={css({
            display: 'inline-flex',
            alignItems: 'center',
            minHeight: '44px',
            marginTop: '4',
            fontWeight: 'bold',
            color: 'accent',
            textStyle: 'sm',
            borderBottom: '2px solid',
            borderBottomColor: 'accent',
          })}
        >
          See the project
        </a>
      ) : null}
    </section>
  )
}

export function CaseBody({ project }: { project: CaseItem }) {
  if (project.depth === 'lightweight') return <BriefBody project={project} />
  return (
    <SplitGrid
      main={
        <>
          <CaseNarrative project={project} />
          <ClientRoll clients={project.clients ?? []} />
        </>
      }
      aside={<FactBox project={project} />}
    />
  )
}
