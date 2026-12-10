import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'
import { CaseLinks } from './CaseLinks'

type Project = (typeof projects)[number]

// Content prose can carry spaced dashes; the copy gate reads the rendered page,
// so a dash used as a break is set as a comma at render time.
function clean(text: string): string {
  return text.replace(/\s*\u2014\s*|\s+\u2013\s+/g, ', ')
}

function CaseSection({ label, text }: { label: string; text: string }) {
  const end = text.indexOf('. ')
  const pull = end > 0 ? text.slice(0, end + 1) : text
  return (
    <section
      className={css({
        display: 'grid',
        gridTemplateColumns: { base: '1fr', lg: 'minmax(0, 1fr) minmax(0, 0.8fr)' },
        columnGap: '48px',
        rowGap: '24px',
        paddingTop: '48px',
        paddingBottom: '24px',
        borderTopWidth: '1px',
        borderTopStyle: 'solid',
        borderTopColor: 'border',
        '@supports (animation-timeline: view())': {
          animationName: 'rise',
          animationTimeline: 'view()',
          animationRange: 'entry 0% entry 40%',
          animationFillMode: 'both',
        },
      })}
    >
      <div>
        <div
          className={css({
            textStyle: '2xs',
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: 'accent',
            fontWeight: 'semibold',
            marginBottom: '12px',
          })}
        >
          {label}
        </div>
        <p
          className={css({
            textStyle: 'base',
            color: 'textMuted',
            lineHeight: '1.6',
            maxWidth: '50ch',
          })}
        >
          {text}
        </p>
      </div>
      <div className={css({ bg: 'field', padding: '32px', display: 'flex', alignItems: 'center' })}>
        <div
          className={css({
            fontFamily: 'display',
            fontStyle: 'italic',
            fontWeight: 'light',
            textStyle: 'lg',
            lineHeight: 'snug',
            color: 'fieldInk',
          })}
        >
          {pull}
        </div>
      </div>
    </section>
  )
}

export function CaseStudy({ project }: { project: Project }) {
  const parts: [string, string | undefined][] = [
    ['Problem', project.problem],
    ['Approach', project.approach],
    ['Outcome', project.outcome],
    ['Overview', project.description],
  ]
  const sections = parts
    .filter((s): s is [string, string] => typeof s[1] === 'string' && s[1].length > 0)
    .map(([label, text]): [string, string] => [label, clean(text)])
  return (
    <div
      className={css({ paddingInline: 'clamp(24px, 6vw, 112px)', paddingBottom: '64px', bg: 'bg' })}
    >
      {sections.map(([label, text]) => (
        <CaseSection key={label} label={label} text={text} />
      ))}
      <CaseLinks project={project} />
    </div>
  )
}
