import { css } from '../../../styled-system/css'
import { featuredProject, selectedWork } from '../../content/projects'
import { IndexRow } from './IndexRow'
import { ZoneHead, yearSpan } from './ZoneHead'

type Featured = NonNullable<typeof featuredProject>

function FeaturedBlock({ project }: { project: Featured }) {
  return (
    <>
      <ZoneHead label="Featured" count="the LLC behind the work" />
      <IndexRow
        featured
        title={project.title}
        href={project.externalUrl ?? project.liveUrl ?? `/work/${project.slug}`}
        type={project.type}
        year={project.year}
        body={project.problem ?? project.description}
        linkLabel={`Visit ${project.title}`}
      />
      <div className={css({ height: 'clamp(40px, 6vh, 72px)' })} />
    </>
  )
}

export function WorkIndex() {
  const span = yearSpan(selectedWork.map((p) => p.year))
  return (
    <section
      id="workindex"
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
      {featuredProject ? <FeaturedBlock project={featuredProject} /> : null}
      <ZoneHead label="Selected work" count={span ? `shipped, ${span}` : 'shipped'} />
      {selectedWork.map((p) => (
        <IndexRow
          key={p.slug}
          title={p.title}
          href={`/work/${p.slug}`}
          type={p.type}
          year={p.year}
          linkLabel={`View ${p.title}`}
        />
      ))}
    </section>
  )
}
