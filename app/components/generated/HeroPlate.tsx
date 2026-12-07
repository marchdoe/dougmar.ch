import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'
import { ClientRoster } from './ClientRoster'
import { Label } from './Label'

type Project = (typeof projects)[number]

export function HeroPhrase() {
  return (
    <h1
      className={css({
        fontFamily: 'display',
        fontWeight: 'bold',
        fontVariant: 'small-caps',
        letterSpacing: 'wide',
        fontSize: { base: '26px', lg: '44px' },
        lineHeight: 'tight',
        color: 'text',
        marginTop: '18px',
        maxWidth: '14ch',
        textAlign: 'right',
        animation: 'wipe 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
        animationDelay: '0ms',
      })}
    >
      <span className={css({ display: 'block' })}>Deep in both.</span>{' '}
      <span className={css({ display: 'block' })}>Not a generalist.</span>
    </h1>
  )
}

function VisitLinks({ project }: { project: Project }) {
  const external = project.externalUrl ?? project.liveUrl
  const link = css({
    display: 'inline-flex',
    alignItems: 'center',
    minHeight: '44px',
    fontWeight: 'bold',
    textStyle: 'base',
  })
  return (
    <div
      className={css({
        order: { base: 2, lg: 0 },
        marginTop: '8px',
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'flex-end',
        columnGap: '5',
        rowGap: '0',
      })}
    >
      <a href={`/work/${project.slug}`} className={link}>
        Read the {project.title} case →
      </a>
      {external ? (
        <a href={external} className={link}>
          Visit {project.title} →
        </a>
      ) : null}
    </div>
  )
}

export function HeroPlate({ project }: { project: Project }) {
  const meta = [project.role, String(project.year), project.type].filter(Boolean).join(' · ')
  return (
    <>
      <Label
        className={css({
          color: 'textFaint',
          marginBottom: '14px',
          animation: 'wipe 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
          animationDelay: '80ms',
        })}
      >
        Selected work · featured project
      </Label>
      <div
        className={css({
          fontFamily: 'display',
          fontWeight: 'bold',
          fontVariant: 'small-caps',
          letterSpacing: 'wide',
          fontSize: { base: '4xl', md: 'hero' },
          lineHeight: 'tight',
          color: 'accent',
          animation: 'wipe 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
          animationDelay: '160ms',
        })}
      >
        {project.title}
      </div>
      <HeroPhrase />
      <div
        className={css({
          color: 'textMuted',
          textStyle: 'xs',
          letterSpacing: 'wide',
          fontVariantCaps: 'all-small-caps',
          textTransform: 'lowercase',
          marginTop: '20px',
        })}
      >
        {meta}
      </div>
      {project.problem ? (
        <p
          className={css({
            order: { base: 1, lg: 0 },
            color: 'textMuted',
            textStyle: 'base',
            maxWidth: '46ch',
            marginTop: { base: '24px', lg: '14px' },
            animation: 'wipe 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
            animationDelay: '240ms',
          })}
        >
          {project.problem}
        </p>
      ) : null}
      <VisitLinks project={project} />
      <ClientRoster clients={project.clients ?? []} href={`/work/${project.slug}`} />
    </>
  )
}
