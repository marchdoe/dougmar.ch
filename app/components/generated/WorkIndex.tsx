import { css } from '../../../styled-system/css'
import { experiments, featuredProject, selectedWork } from '../../content/projects'
import { FeaturedExtras } from './FeaturedExtras'
import { SectionHead } from './SectionHead'
import { WorkRow } from './WorkRow'

const workOffsets = [1, 2, 1, 2, 1]
const expOffsets = [3, 1, 2, 1, 3]

function offsetFor(title: string, pattern: number[], i: number) {
  return title.length > 8 ? 1 : (pattern[i % pattern.length] ?? 1)
}

export function WorkIndex() {
  return (
    <section
      id="work"
      className={css({
        position: 'relative',
        bg: 'field',
        color: 'fieldInk',
        paddingTop: { base: '16px', md: 'clamp(28px, 4vw, 52px)' },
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
      <span
        aria-hidden="true"
        className={css({
          display: { base: 'none', md: 'block' },
          position: 'absolute',
          left: 'calc(6vw - 2px)',
          top: 'clamp(28px, 4vw, 52px)',
          writingMode: 'vertical-rl',
          transform: 'rotate(180deg)',
          fontFamily: 'body',
          fontVariant: 'small-caps',
          textTransform: 'lowercase',
          letterSpacing: 'widest',
          textStyle: 'sm',
          fontWeight: 'semibold',
          color: 'fieldInk',
        })}
      >
        selected work · 2008–2026
      </span>
      <SectionHead heading="Selected work" note="Designed, built and shipped" />
      <ol className={css({ listStyle: 'none', margin: '0', padding: '0' })}>
        {featuredProject ? (
          <WorkRow
            href={`/work/${featuredProject.slug}`}
            title={featuredProject.title}
            year={featuredProject.year}
            label={featuredProject.role ?? featuredProject.type}
            offset={1}
          >
            <FeaturedExtras
              slug={featuredProject.slug}
              problem={featuredProject.problem}
              external={featuredProject.externalUrl ?? featuredProject.liveUrl}
            />
          </WorkRow>
        ) : null}
        {selectedWork.map((p, i) => (
          <WorkRow
            key={p.slug}
            href={`/work/${p.slug}`}
            title={p.title}
            year={p.year}
            label={p.type}
            offset={offsetFor(p.title, workOffsets, i)}
          />
        ))}
      </ol>
      <SectionHead heading="Experiments" note="Side quests & early web" spaced />
      <ol className={css({ listStyle: 'none', margin: '0', padding: '0' })}>
        {experiments.map((p, i) => (
          <WorkRow
            key={p.slug}
            href={`/work/${p.slug}`}
            title={p.title}
            year={p.year}
            label={p.type}
            offset={offsetFor(p.title, expOffsets, i)}
          />
        ))}
      </ol>
    </section>
  )
}
