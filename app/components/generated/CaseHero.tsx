import { css } from '../../../styled-system/css'
import type { Project } from './fields'
import { PageMark } from './PageMark'

export function CaseHero({ project }: { project: Project }) {
  return (
    <section
      className={css({
        position: 'relative',
        bg: 'bg',
        paddingTop: 'clamp(96px, 12vw, 140px)',
        paddingBottom: 'clamp(40px, 6vw, 72px)',
        paddingInline: 'clamp(24px, 6vw, 112px)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        textAlign: 'right',
      })}
    >
      <PageMark />
      <p
        className={css({
          textStyle: 'sm',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          color: 'textFaint',
          marginBottom: 'clamp(8px, 1.5vw, 16px)',
          animation: 'wipe 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
          animationDelay: '80ms',
        })}
      >
        Case study
      </p>
      <h1
        className={css({
          fontFamily: 'display',
          fontSize: { base: '3xl', lg: 'hero' },
          fontWeight: 'normal',
          lineHeight: '0.9',
          letterSpacing: '0.01em',
          color: 'text',
          whiteSpace: 'nowrap',
          animation: 'wipe 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
          animationDelay: '0ms',
        })}
      >
        {project.title}
      </h1>
    </section>
  )
}
