import type { projects } from '../../content/projects'
import { css } from '../../../styled-system/css'
import { CaseLinks } from './CaseLinks'
import { CaseNarrative } from './CaseNarrative'
import { CasePlate } from './CasePlate'
import { RevealSection } from './RevealSection'

type Project = (typeof projects)[number]

export function CaseStudy({ project }: { project: Project }) {
  const lead = project.problem ?? project.description ?? ''
  return (
    <>
      <RevealSection tone="plain" label="Overview">
        <div
          className={css({
            display: 'grid',
            gridTemplateColumns: {
              base: 'minmax(0, 1fr)',
              lg: 'minmax(260px, 360px) minmax(0, 1fr)',
            },
            gap: { base: '28px', lg: '48px' },
            alignItems: 'start',
          })}
        >
          <CasePlate project={project} />
          {lead ? (
            <div className={css({ minWidth: '0' })}>
              <div
                className={css({
                  fontSize: 'xs',
                  fontWeight: 'bold',
                  textTransform: 'uppercase',
                  letterSpacing: 'wider',
                  color: 'textMuted',
                  marginBottom: '8px',
                })}
              >
                Problem
              </div>
              <p
                className={css({
                  textStyle: { base: 'md', lg: 'lg' },
                  lineHeight: '1.45',
                  color: 'textMuted',
                  maxWidth: '46ch',
                  margin: '0',
                  overflowWrap: 'break-word',
                })}
              >
                {lead}
              </p>
            </div>
          ) : null}
        </div>
      </RevealSection>
      <CaseNarrative project={project} />
      <CaseLinks project={project} />
    </>
  )
}
