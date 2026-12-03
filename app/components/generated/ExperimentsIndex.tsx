import { css } from '../../../styled-system/css'
import { experiments } from '../../content/projects'
import { IndexRow } from './IndexRow'
import { ZoneHead, yearSpan } from './ZoneHead'

export function ExperimentsIndex() {
  const span = yearSpan(experiments.map((p) => p.year))
  return (
    <section
      id="work"
      className={css({
        bg: 'bgAlt',
        paddingTop: 'clamp(40px, 8vh, 96px)',
        paddingBottom: 'clamp(40px, 8vh, 88px)',
        paddingInline: 'clamp(24px, 6vw, 112px)',
        '@supports (animation-timeline: view())': {
          animationName: 'rise',
          animationTimeline: 'view()',
          animationRange: 'entry 0% entry 40%',
          animationFillMode: 'both',
        },
      })}
    >
      <ZoneHead label="The experiments" count={span ? `made gladly, ${span}` : 'made gladly'} />
      {experiments.map((p) => (
        <IndexRow
          key={p.slug}
          title={p.title}
          href={p.externalUrl ?? p.liveUrl ?? `/work/${p.slug}`}
          type={p.type}
          year={p.year}
          body={p.description}
          linkLabel={`Open ${p.title}`}
        />
      ))}
    </section>
  )
}
