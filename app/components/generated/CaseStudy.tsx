import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'

type CaseProject = (typeof projects)[number]

function CasePanels({ project }: { project: CaseProject }) {
  const panels = [
    { label: 'Overview', text: project.description },
    { label: 'Problem', text: project.problem },
    { label: 'Approach', text: project.approach },
    { label: 'Outcome', text: project.outcome },
  ].filter((panel): panel is { label: string; text: string } => Boolean(panel.text))
  if (panels.length === 0) return null
  return (
    <section
      className={css({
        bg: 'field',
        color: 'fieldInk',
        paddingTop: { base: '48px', lg: '96px' },
        paddingBottom: { base: '48px', lg: '96px' },
        paddingInline: { base: '24px', lg: '6vw' },
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
        columnGap: '40px',
        rowGap: '40px',
        '@supports (animation-timeline: view())': {
          animationName: 'rise',
          animationTimeline: 'view()',
          animationRange: 'entry 0% entry 40%',
          animationFillMode: 'both',
        },
      })}
    >
      {panels.map((panel) => (
        <div
          key={panel.label}
          className={css({
            borderTopWidth: '1px',
            borderTopStyle: 'solid',
            borderTopColor: 'fieldBorder',
            paddingTop: '16px',
          })}
        >
          <h2
            className={css({
              fontSize: '13px',
              letterSpacing: 'widest',
              textTransform: 'uppercase',
              color: 'fieldInkMuted',
              fontWeight: 'bold',
              marginBottom: '14px',
            })}
          >
            {panel.label}
          </h2>
          <p
            className={css({
              fontSize: '16px',
              lineHeight: '1.6',
              color: 'fieldInk',
              maxWidth: '48ch',
            })}
          >
            {panel.text}
          </p>
        </div>
      ))}
    </section>
  )
}

function CaseLinks({ project }: { project: CaseProject }) {
  const links = [
    { label: 'Visit the live site', href: project.liveUrl },
    { label: 'Read the source', href: project.githubUrl },
    { label: 'See it', href: project.externalUrl },
  ].filter((link): link is { label: string; href: string } => Boolean(link.href))
  return (
    <section
      className={css({
        bg: 'bg',
        paddingTop: { base: '40px', lg: '64px' },
        paddingBottom: { base: '48px', lg: '72px' },
        paddingInline: { base: '28px', lg: '6vw' },
        display: 'grid',
        gridTemplateColumns: { base: '1fr', lg: '2fr 1fr' },
        columnGap: '5vw',
        rowGap: '32px',
      })}
    >
      <ul
        className={css({
          listStyle: 'none',
          padding: '0',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '10px',
        })}
      >
        {(project.stack ?? []).map((item) => (
          <li
            key={item}
            className={css({
              fontSize: '14px',
              color: 'textMuted',
              borderWidth: '1px',
              borderStyle: 'solid',
              borderColor: 'border',
              paddingBlock: '6px',
              paddingInline: '12px',
            })}
          >
            {item}
          </li>
        ))}
      </ul>
      <div className={css({ display: 'flex', flexDirection: 'column', gap: '4px' })}>
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className={css({
              fontSize: '17px',
              fontWeight: 'bold',
              color: 'accent',
              minHeight: '44px',
              display: 'inline-flex',
              alignItems: 'center',
              textDecoration: 'underline',
              textUnderlineOffset: '5px',
            })}
          >
            {link.label}
          </a>
        ))}
      </div>
    </section>
  )
}

export function CaseStudy({ project }: { project: CaseProject }) {
  return (
    <>
      <CasePanels project={project} />
      <CaseLinks project={project} />
    </>
  )
}
