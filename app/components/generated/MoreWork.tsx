import { css } from '../../../styled-system/css'
import { projects } from '../../content/projects'
import { SectionHead } from './SectionHead'
import { WorkRow } from './WorkRow'

const offsets = [1, 2, 1, 3, 1, 2]

export function MoreWork({ slug }: { slug: string }) {
  const others = projects.filter((p) => p.slug !== slug)
  return (
    <section
      className={css({
        bg: 'field',
        color: 'fieldInk',
        paddingTop: 'clamp(28px, 4vw, 52px)',
        paddingBottom: 'clamp(44px, 6vw, 80px)',
        paddingRight: '6vw',
        paddingLeft: { base: '6vw', md: 'calc(6vw + 40px)' },
        '@supports (animation-timeline: view())': {
          animationName: 'rise',
          animationTimeline: 'view()',
          animationRange: 'entry 0% entry 40%',
          animationFillMode: 'both',
        },
      })}
    >
      <SectionHead heading="More work" note="The rest of the index" />
      <ol className={css({ listStyle: 'none', margin: '0', padding: '0' })}>
        {others.map((p, i) => (
          <WorkRow
            key={p.slug}
            href={`/work/${p.slug}`}
            title={p.title}
            year={p.year}
            label={p.type}
            offset={p.title.length > 8 ? 1 : (offsets[i % offsets.length] ?? 1)}
          />
        ))}
      </ol>
    </section>
  )
}
