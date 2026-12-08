import { css } from '../../../styled-system/css'
import type { Project } from '../../content/projects'
import { CaseExtras } from './CaseExtras'

function narrative(p: Project) {
  return [
    { label: 'Problem', text: p.problem ?? '' },
    { label: 'Approach', text: p.approach ?? '' },
    { label: 'Outcome', text: p.outcome ?? '' },
    { label: 'Overview', text: p.description ?? '' },
  ].filter((n) => n.text !== '')
}

const labelCls = css({
  display: 'block',
  fontWeight: 'bold',
  textTransform: 'uppercase',
  textStyle: 'sm',
  letterSpacing: 'wider',
  color: 'textMuted',
  paddingTop: '3',
  marginBottom: '3',
  borderTopWidth: '1px',
  borderTopStyle: 'solid',
  borderTopColor: 'borderStrong',
})

export function CaseBody({ project }: { project: Project }) {
  return (
    <section
      className={css({
        bg: 'surface',
        borderTopWidth: '2px',
        borderTopStyle: 'solid',
        borderTopColor: 'borderStrong',
        paddingBlock: { base: '6', md: '8' },
        paddingInline: { base: '4', md: '6', xl: '8' },
        '@supports (animation-timeline: view())': {
          animationName: 'rise',
          animationTimeline: 'view()',
          animationRange: 'entry 0% entry 40%',
          animationFillMode: 'both',
        },
      })}
    >
      <div
        className={css({
          display: 'grid',
          gridTemplateColumns: { base: '1fr', lg: 'repeat(auto-fit, minmax(280px, 1fr))' },
          gap: { base: '6', lg: '7' },
        })}
      >
        {narrative(project).map((n) => (
          <div key={n.label} className={css({ minWidth: '0' })}>
            <span className={labelCls}>{n.label}</span>
            <p
              className={css({
                textStyle: 'base',
                lineHeight: 'loose',
                color: 'text',
                maxWidth: '48ch',
              })}
            >
              {n.text}
            </p>
          </div>
        ))}
      </div>
      <CaseExtras project={project} />
    </section>
  )
}
