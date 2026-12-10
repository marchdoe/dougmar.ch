import { css } from '../../../styled-system/css'
import { experiments, featuredProject, selectedWork } from '../../content/projects'
import { FeatureCard } from './FeatureCard'
import { IndexList } from './IndexList'

export function WorkIndex() {
  return (
    <main
      id="work"
      className={css({
        paddingTop: '64px',
        paddingBottom: '40px',
        paddingInline: 'clamp(24px, 6vw, 112px)',
        bg: 'bgAlt',
        '@supports (animation-timeline: view())': {
          animationName: 'rise',
          animationTimeline: 'view()',
          animationRange: 'entry 0% entry 40%',
          animationFillMode: 'both',
        },
      })}
    >
      <h2
        className={css({
          fontFamily: 'display',
          fontWeight: 'bold',
          fontSize: 'clamp(20px, 2.4vw, 30px)',
          letterSpacing: '-0.01em',
          marginBottom: '8px',
          color: 'text',
        })}
      >
        Client work pays the bills.
      </h2>
      <p
        className={css({
          textStyle: 'sm',
          color: 'textMuted',
          maxWidth: '50ch',
          marginBottom: '36px',
        })}
      >
        The experiments are where everything starts. Four aces, three experiments, and a pile of
        weekend builds, each one shipped or it didn't.
      </p>
      {featuredProject ? <FeatureCard project={featuredProject} /> : null}
      <IndexList kind="selected" label="Selected work" items={selectedWork} />
      <IndexList kind="experiments" label="Experiments" items={experiments} />
    </main>
  )
}
