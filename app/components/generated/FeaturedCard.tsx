import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'

type Project = (typeof projects)[number]

export function FeaturedCard({ project }: { project: Project }) {
  const href = project.externalUrl ?? project.liveUrl ?? `/work/${project.slug}`
  const meta = [project.role ?? '', String(project.year), project.type]
    .filter((v) => v !== '')
    .join(' · ')
  const text = project.problem ?? project.description ?? ''
  return (
    <a
      href={href}
      className={css({
        display: { base: 'block', md: 'grid' },
        gridTemplateColumns: { md: '1fr', lg: '1.1fr 0.9fr' },
        alignItems: 'end',
        columnGap: '48px',
        rowGap: '22px',
        bg: 'field',
        color: 'fieldInk',
        paddingTop: { base: '30px', md: '52px' },
        paddingBottom: { base: '34px', md: '52px' },
        paddingInline: { base: '24px', md: '5vw' },
        marginBottom: '12px',
        _hover: { color: 'fieldInk' },
      })}
    >
      <div>
        <div
          className={css({
            fontSize: '12px',
            fontWeight: 'bold',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'fieldInkMuted',
            marginBottom: '12px',
          })}
        >
          Featured
        </div>
        <h3
          className={css({
            fontFamily: 'display',
            fontWeight: 'bold',
            fontSize: 'clamp(28px, 8.5vw, 72px)',
            textTransform: 'uppercase',
            letterSpacing: '0.004em',
            lineHeight: '0.98',
            color: 'fieldInk',
          })}
        >
          {project.title}
        </h3>
        <div
          className={css({
            marginTop: '12px',
            fontSize: '13px',
            fontWeight: 'bold',
            letterSpacing: '0.09em',
            textTransform: 'uppercase',
            color: 'fieldInkMuted',
          })}
        >
          {meta}
        </div>
      </div>
      <div className={css({ alignSelf: 'end' })}>
        {text ? (
          <p
            className={css({
              marginTop: { base: '16px', md: '0' },
              maxWidth: '50ch',
              color: 'fieldInkMuted',
              fontSize: '15px',
              lineHeight: '1.55',
            })}
          >
            {text}
          </p>
        ) : null}
        <span
          className={css({
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            marginTop: '22px',
            minHeight: '44px',
            fontWeight: 'bold',
            fontSize: '13px',
            letterSpacing: '0.09em',
            textTransform: 'uppercase',
            color: 'fieldInk',
            borderBottomWidth: '2px',
            borderBottomStyle: 'solid',
            borderBottomColor: 'accentAlt',
            paddingTop: '4px',
          })}
        >
          Open {project.title} ↗
        </span>
      </div>
    </a>
  )
}
