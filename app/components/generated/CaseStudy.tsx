import { css, cx } from '../../../styled-system/css'
import { capClass, sectionClass } from './cap'
import { ClientBand } from './ClientBand'
import { OtherTracks } from './OtherTracks'
import type { Track } from './tracks'

type Project = Track['project']

function storyOf(project: Project) {
  return [
    { head: 'Problem', text: project.problem ?? '' },
    { head: 'Approach', text: project.approach ?? '' },
    { head: 'Outcome', text: project.outcome ?? '' },
  ].filter((part) => part.text !== '')
}

function StoryPart({ head, text }: { head: string; text: string }) {
  return (
    <div className={css({ marginTop: { base: '48px', xl: '64px' } })}>
      <h2
        className={css({
          fontFamily: 'display',
          fontWeight: '700',
          fontSize: { base: '36px', xl: '48px' },
          lineHeight: '1',
          letterSpacing: '-0.02em',
          marginBottom: { base: '24px', xl: '32px' },
        })}
      >
        {head}
      </h2>
      <p
        className={css({
          fontSize: { base: '16px', md: '18px' },
          lineHeight: '1.6',
          maxWidth: '34em',
        })}
      >
        {text}
      </p>
    </div>
  )
}

export function CaseStudy({ track }: { track: Track }) {
  const { project } = track
  return (
    <>
      <section className={sectionClass}>
        <div className={css({ gridColumn: { xl: '2' }, gridRow: { xl: '1' }, minWidth: '0' })}>
          <div className={cx(capClass, css({ color: 'textMuted', marginBottom: '12px' }))}>
            Liner notes
          </div>
          {project.description ? (
            <p
              className={css({
                fontSize: { base: '18px', md: '20px' },
                fontWeight: '600',
                lineHeight: '1.5',
                maxWidth: '32em',
              })}
            >
              {project.description}
            </p>
          ) : null}
          {storyOf(project).map((part) => (
            <StoryPart key={part.head} head={part.head} text={part.text} />
          ))}
        </div>
        <div
          className={css({
            gridColumn: { xl: '1' },
            gridRow: { xl: '1' },
            marginTop: { base: '24px', xl: '0' },
          })}
        >
          <OtherTracks />
        </div>
      </section>
      <ClientBand clients={project.clients ?? []} />
    </>
  )
}
