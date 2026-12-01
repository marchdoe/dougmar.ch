import { css } from '../../../styled-system/css'
import { experiments, featuredProject, selectedWork } from '../../content/projects'
import { FeaturedProject } from './FeaturedProject'
import { RevealSection } from './RevealSection'
import { SectionHead } from './SectionHead'
import { WorkRows } from './WorkRows'

export function WorkIndex() {
  return (
    <RevealSection id="work">
      <div
        className={css({
          paddingTop: { base: '56px', lg: '72px' },
          paddingBottom: { base: '48px', lg: '64px' },
          paddingInline: { base: '5vw', lg: '6vw' },
        })}
      >
        <p
          className={css({
            fontFamily: 'display',
            fontWeight: 'normal',
            fontSize: '2xl',
            lineHeight: 'tight',
            color: 'text',
            maxWidth: '24ch',
            marginBottom: '40px',
          })}
        >
          Design and engineering as one job, not two teams passing files.
        </p>
        <SectionHead>Selected work</SectionHead>
        {featuredProject ? <FeaturedProject project={featuredProject} /> : null}
        <WorkRows items={selectedWork} start={1} external={false} />
        <h3
          className={css({
            fontVariant: 'small-caps',
            textTransform: 'lowercase',
            letterSpacing: 'wider',
            fontSize: 'sm',
            color: 'textMuted',
            marginTop: '40px',
            marginBottom: '6px',
          })}
        >
          Experiments
        </h3>
        <WorkRows items={experiments} start={selectedWork.length + 1} external />
      </div>
    </RevealSection>
  )
}
