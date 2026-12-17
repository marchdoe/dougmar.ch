import { css } from '../../../styled-system/css'
import type { ProjectRecord } from './chapters'
import { CaseClients } from './CaseClients'
import { CaseMeta } from './CaseMeta'
import { CaseNarrative } from './CaseNarrative'
import { CaseLinks, CaseStack } from './CaseStack'

export function CaseStudy({ project }: { project: ProjectRecord }) {
  return (
    <section
      className={css({
        bg: 'bg',
        color: 'text',
        display: 'grid',
        gridTemplateColumns: {
          base: 'minmax(0, 1fr)',
          md: '280px minmax(0, 1fr)',
          lg: '300px minmax(0, 1fr)',
        },
        columnGap: { md: '32px', lg: '48px' },
        rowGap: '24px',
        paddingInline: { base: '16px', md: '32px', xl: '56px' },
        paddingBottom: { base: '48px', md: '72px' },
      })}
    >
      <CaseMeta project={project} />
      <CaseNarrative project={project} />
      <CaseClients clients={project.clients ?? []} />
      <CaseStack stack={project.stack ?? []} />
      <CaseLinks project={project} />
    </section>
  )
}
