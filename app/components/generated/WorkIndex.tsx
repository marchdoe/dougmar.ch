import { css } from '../../../styled-system/css'
import { experiments, featuredProject, selectedWork } from '../../content/projects'

const list = [featuredProject, ...selectedWork, ...experiments].filter(
  (p): p is NonNullable<typeof featuredProject> => Boolean(p)
)

export function WorkIndex() {
  return (
    <section
      aria-label="Selected work"
      className={css({
        bg: 'bg',
        paddingTop: { base: '72px', lg: '120px' },
        paddingBottom: { base: '56px', lg: '72px' },
        paddingInline: { base: '28px', lg: '6vw' },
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
          fontSize: '13px',
          letterSpacing: 'widest',
          textTransform: 'uppercase',
          color: 'textFaint',
          fontWeight: 'bold',
          marginBottom: '26px',
        })}
      >
        Cut to what ships: the work
      </div>
      <div
        className={css({
          borderTopWidth: '1px',
          borderTopStyle: 'solid',
          borderTopColor: 'borderStrong',
        })}
      >
        {list.map((project) => (
          <a
            key={project.slug}
            href={`/work/${project.slug}`}
            className={css({
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'baseline',
              rowGap: '4px',
              columnGap: '14px',
              borderBottomWidth: '1px',
              borderBottomStyle: 'solid',
              borderBottomColor: 'border',
              paddingBlock: '16px',
              minHeight: '60px',
              _hover: {
                '& > span:first-child': {
                  color: 'accent',
                  textDecoration: 'underline',
                  textDecorationColor: 'accent',
                  textUnderlineOffset: '6px',
                  textDecorationThickness: '2px',
                },
              },
            })}
          >
            <span
              className={css({
                fontFamily: 'display',
                fontSize: 'clamp(26px, 5vw, 40px)',
                fontWeight: 'normal',
                lineHeight: '1.1',
                color: 'text',
                letterSpacing: '-0.01em',
                transition: 'color 0.2s ease',
              })}
            >
              {project.title}
            </span>
            <span
              className={css({
                fontSize: { base: '14px', lg: '15px' },
                color: 'textFaint',
                marginLeft: 'auto',
                letterSpacing: '0.02em',
                fontVariantNumeric: 'tabular-nums',
              })}
            >
              {project.type} · {project.year}
            </span>
          </a>
        ))}
      </div>
    </section>
  )
}
