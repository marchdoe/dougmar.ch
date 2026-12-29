import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'
import { SectionHead } from './SectionHead'

type Project = (typeof projects)[number]

function CaseSection({ title, text }: { title: string; text: string }) {
  return (
    <section
      className={css({
        display: 'grid',
        gridTemplateColumns: { base: 'minmax(0, 1fr)', xl: '200px minmax(0, 600px)' },
        columnGap: { xl: '40px' },
        rowGap: '12px',
        borderTop: '1px solid',
        borderTopColor: 'border',
        paddingTop: { base: '32px', xl: '40px' },
        paddingBottom: { base: '40px', xl: '64px' },
      })}
    >
      <SectionHead title={title} />
      <div className={css({ display: 'grid', gap: '16px', maxWidth: '600px' })}>
        {text.split('\n\n').map((paragraph) => (
          <p key={paragraph} className={css({ fontSize: '18px', lineHeight: '1.5' })}>
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  )
}

function ProjectLinks({ project }: { project: Project }) {
  const links = [
    { label: `Visit ${project.title}`, href: project.liveUrl ?? project.externalUrl },
    { label: 'Source on GitHub', href: project.githubUrl },
  ]
  return (
    <div className={css({ display: 'flex', flexWrap: 'wrap', columnGap: '24px' })}>
      {links.map((link) =>
        link.href ? (
          <a
            key={link.label}
            href={link.href}
            className={css({
              display: 'flex',
              alignItems: 'center',
              minHeight: '44px',
              fontWeight: '600',
              fontSize: { base: '16px', xl: '18px' },
            })}
          >
            <span className={css({ borderBottom: '2px solid', borderBottomColor: 'text' })}>
              {link.label}
            </span>
          </a>
        ) : null
      )}
    </div>
  )
}

export function CaseNarrative({ project }: { project: Project }) {
  const sections = [
    { title: 'Overview', text: project.description },
    { title: 'Problem', text: project.problem },
    { title: 'Approach', text: project.approach },
    { title: 'Outcome', text: project.outcome },
  ]
  return (
    <div className={css({ minWidth: '0' })}>
      {sections.map((section) =>
        section.text ? (
          <CaseSection key={section.title} title={section.title} text={section.text} />
        ) : null
      )}
      <ProjectLinks project={project} />
    </div>
  )
}
