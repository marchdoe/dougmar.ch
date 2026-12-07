import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'
import { textField } from './caseFields'

type Project = (typeof projects)[number]

function CaseRow({ label, body }: { label: string; body: string }) {
  return (
    <div
      className={css({
        display: 'grid',
        gridTemplateColumns: { base: '1fr', md: 'minmax(0, 2fr) minmax(0, 3fr)' },
        columnGap: '7',
        rowGap: '3',
        paddingBlock: '6',
        borderTopWidth: '1px',
        borderTopStyle: 'solid',
        borderTopColor: 'border',
      })}
    >
      <h2
        className={css({
          fontFamily: 'display',
          fontWeight: 'bold',
          fontVariant: 'small-caps',
          letterSpacing: 'wide',
          fontSize: { base: '32px', lg: '44px' },
          lineHeight: 'tight',
          color: 'accent',
          textAlign: { base: 'left', md: 'right' },
        })}
      >
        {label}
      </h2>
      <p
        className={css({
          textStyle: 'base',
          color: 'text',
          maxWidth: { base: '46ch', lg: 'none' },
          columnCount: { base: 1, lg: 2 },
          columnGap: '7',
        })}
      >
        {body}
      </p>
    </div>
  )
}

export function CaseBody({ project }: { project: Project }) {
  const parts = [
    { label: 'Summary', body: textField(project, 'description') },
    { label: 'Problem', body: textField(project, 'problem') },
    { label: 'Approach', body: textField(project, 'approach') },
    { label: 'Outcome', body: textField(project, 'outcome') },
  ].filter((part) => part.body !== '')
  const stack = project.stack ?? []
  return (
    <section
      className={css({
        bg: 'bgAlt',
        borderTopWidth: '1px',
        borderTopStyle: 'solid',
        borderTopColor: 'borderStrong',
        paddingTop: '4',
        paddingBottom: '56px',
        paddingInline: 'clamp(20px, 6vw, 112px)',
        '@supports (animation-timeline: view())': {
          animationName: 'rise',
          animationTimeline: 'view()',
          animationRange: 'entry 0% entry 40%',
          animationFillMode: 'both',
        },
      })}
    >
      {parts.map((part) => (
        <CaseRow key={part.label} label={part.label} body={part.body} />
      ))}
      {stack.length > 0 ? <CaseRow label="Stack" body={stack.join(', ')} /> : null}
    </section>
  )
}
