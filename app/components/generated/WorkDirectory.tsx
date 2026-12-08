import { css } from '../../../styled-system/css'
import { experiments, selectedWork } from '../../content/projects'
import { FeaturedProject } from './FeaturedProject'
import { WorkList } from './WorkList'

export function WorkDirectory() {
  return (
    <section
      id="work"
      className={css({
        bg: 'surface',
        borderTopWidth: '2px',
        borderTopStyle: 'solid',
        borderTopColor: 'borderStrong',
        paddingBlock: { base: '6', md: '8' },
        paddingInline: { base: '4', md: '6', xl: '8' },
        '@supports (animation-timeline: view())': {
          animationName: 'rise',
          animationTimeline: 'view()',
          animationRange: 'entry 0% entry 40%',
          animationFillMode: 'both',
        },
      })}
    >
      <div
        className={css({
          fontWeight: 'bold',
          textTransform: 'uppercase',
          textStyle: 'xs',
          letterSpacing: 'widest',
          color: 'textMuted',
          marginBottom: '6',
        })}
      >
        {'Selected Work & Experiments'}
      </div>
      <FeaturedProject />
      <WorkList title="Selected Work" items={selectedWork} />
      <div className={css({ marginTop: { base: '6', md: '7' } })}>
        <WorkList title="Experiments" items={experiments} />
      </div>
    </section>
  )
}
