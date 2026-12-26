import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'
import { Snow } from './Snow'
import { TrailSymbol } from './TrailSymbol'

type Project = (typeof projects)[number]

const row = css({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  columnGap: '32px',
  rowGap: '12px',
})

const nameplate = css({
  display: 'flex',
  alignItems: 'center',
  gap: { base: '12px', xl: '24px' },
})

const symbol = css({
  height: { base: '28px', sm: '40px', xl: '56px' },
  width: 'auto',
  flexShrink: '0',
})

// The phone size is set so the longest name fits beside its symbol at 360.
const title = css({
  fontFamily: 'display',
  fontWeight: 'normal',
  fontSize: { base: '40px', sm: '56px', xl: '4xl' },
  lineHeight: '1',
  letterSpacing: '-0.01em',
  animation: 'settle 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
  animationDelay: '0ms',
})

const meta = css({
  margin: '0',
  fontSize: { base: '20px', xl: '24px' },
  lineHeight: '1.3',
  fontWeight: '500',
  color: 'fieldInkMuted',
})

const standfirst = css({
  margin: '0',
  marginTop: { base: '20px', xl: '28px' },
  maxWidth: '50ch',
  fontSize: { base: '20px', xl: '24px' },
  lineHeight: '1.45',
})

export function RunTitle({ project }: { project: Project }) {
  return (
    <Snow>
      <div className={row}>
        <div className={nameplate}>
          <TrailSymbol type={project.type} className={symbol} />
          <h1 className={title}>{project.title}</h1>
        </div>
        <p className={meta}>
          {project.type}, {project.year}
        </p>
      </div>
      {project.description ? <p className={standfirst}>{project.description}</p> : null}
    </Snow>
  )
}
