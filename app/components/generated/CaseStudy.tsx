import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'
import { ClientGrid } from './ClientGrid'
import { FactList } from './FactList'
import { Narrative } from './Narrative'
import { ProjectLinks } from './ProjectLinks'

type Project = (typeof projects)[number]

const body = css({
  width: '100%',
  maxWidth: '1536px',
  marginInline: 'auto',
  paddingInline: { base: '20px', sm: '32px', lg: '48px' },
  paddingTop: { base: '48px', lg: '64px' },
  paddingBottom: { base: '64px', lg: '96px' },
})

const columns = css({
  display: 'grid',
  gridTemplateColumns: { base: 'minmax(0, 1fr)', lg: 'minmax(0, 640px) minmax(0, 1fr)' },
  columnGap: { base: '0', lg: '80px' },
  rowGap: '56px',
  alignItems: 'start',
})

const side = css({ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', rowGap: '32px' })

export function CaseStudy({ project }: { project: Project }) {
  return (
    <div className={body}>
      <div className={columns}>
        <Narrative
          chapters={[
            { head: 'What it is', body: project.description },
            { head: 'Problem', body: project.problem },
            { head: 'Approach', body: project.approach },
            { head: 'Outcome', body: project.outcome },
          ]}
        />
        <div className={side}>
          <FactList
            title="Details"
            facts={[
              { label: 'Role', value: project.role },
              { label: 'Timeline', value: project.timeline },
              { label: 'Status', value: project.status },
              { label: 'Stack', value: project.stack?.join(', ') },
            ]}
          />
          <ProjectLinks
            links={[
              { label: `Visit ${project.title}`, url: project.liveUrl ?? project.externalUrl },
              { label: 'Source on GitHub', url: project.githubUrl },
            ]}
          />
        </div>
      </div>
      <ClientGrid clients={project.clients} />
    </div>
  )
}
