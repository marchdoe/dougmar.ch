import { css } from '../../../styled-system/css'
import type { featuredProject } from '../../content/projects'

type Featured = NonNullable<typeof featuredProject>

export function FeaturedProject({ project }: { project: Featured }) {
  const meta = ['Featured', project.role, String(project.year)].filter(Boolean).join(' · ')
  const href = project.externalUrl ?? project.liveUrl ?? `/work/${project.slug}`
  return (
    <article
      className={css({
        display: 'flex',
        flexDirection: 'column',
        gap: '14px',
        paddingBottom: '36px',
        marginBottom: '36px',
        borderBottomWidth: '1px',
        borderBottomStyle: 'solid',
        borderBottomColor: 'border',
      })}
    >
      <div
        className={css({
          fontSize: 'xs',
          fontVariant: 'small-caps',
          letterSpacing: 'wide',
          color: 'textMuted',
        })}
      >
        {meta}
      </div>
      <h3
        className={css({
          fontFamily: 'display',
          fontWeight: 'bold',
          fontSize: { base: '40px', lg: '72px' },
          lineHeight: '1',
          letterSpacing: 'tight',
          color: 'text',
        })}
      >
        {project.title}
      </h3>
      {project.problem ? (
        <p
          className={css({
            fontSize: 'md',
            lineHeight: 'normal',
            color: 'textMuted',
            maxWidth: '50ch',
          })}
        >
          {project.problem}
        </p>
      ) : null}
      <a
        href={href}
        className={css({
          alignSelf: 'flex-start',
          display: 'inline-flex',
          alignItems: 'center',
          minHeight: '44px',
          fontSize: 'sm',
          fontWeight: 'bold',
          color: 'accent',
          textDecoration: 'underline',
          textUnderlineOffset: '4px',
          _hover: { color: 'accentAlt' },
        })}
      >
        Open case →
      </a>
    </article>
  )
}
