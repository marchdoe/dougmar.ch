import { css } from '../../../styled-system/css'
import { RailList } from './RailList'
import { textField } from './tracks'
import type { Track } from './tracks'

type Project = Track['project']

const linkClass = css({
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: '44px',
  fontWeight: '700',
  fontSize: '16px',
  textDecoration: 'underline',
  textUnderlineOffset: '4px',
  textDecorationThickness: '2px',
})

function caseFacts(project: Project) {
  return [
    { label: 'Role', value: project.role ?? '' },
    { label: 'Timeline', value: textField(project, 'timeline') },
    { label: 'Status', value: textField(project, 'status') },
    { label: 'Stack', value: (project.stack ?? []).join(', ') },
  ]
}

function CaseLinks({ project }: { project: Project }) {
  return (
    <div className={css({ display: 'flex', flexWrap: 'wrap', columnGap: '22px' })}>
      {project.liveUrl ? (
        <a href={project.liveUrl} className={linkClass}>
          Live site
        </a>
      ) : null}
      {project.githubUrl ? (
        <a href={project.githubUrl} className={linkClass}>
          Source on GitHub
        </a>
      ) : null}
    </div>
  )
}

export function CaseRail({ track }: { track: Track }) {
  return (
    <div className={css({ display: 'flex', flexDirection: 'column', gap: '24px' })}>
      <RailList facts={caseFacts(track.project)} />
      <CaseLinks project={track.project} />
    </div>
  )
}
