import { css, cx } from '../../../styled-system/css'
import { featuredProject } from '../../content/projects'
import { featuredMeta, outbound, summary } from './fields'
import { MetaList } from './MetaList'
import { reveal } from './reveal'

const ruleLink = css({
  display: 'inline-block',
  textStyle: 'base',
  color: 'accent',
  borderBottomWidth: '2px',
  borderBottomStyle: 'solid',
  borderBottomColor: 'accent',
  paddingBottom: '3px',
  minHeight: '44px',
  lineHeight: '40px',
  _hover: { color: 'accentAlt', borderBottomColor: 'accentAlt' },
})

export function FeaturedSection() {
  const project = featuredProject
  if (!project) return null
  const url = outbound(project)
  return (
    <section
      className={cx(
        reveal,
        css({
          bg: 'bgAlt',
          paddingBlock: 'clamp(56px, 9vw, 120px)',
          paddingInline: 'clamp(24px, 6vw, 112px)',
          borderTopWidth: '1px',
          borderTopStyle: 'solid',
          borderTopColor: 'border',
        })
      )}
    >
      <p
        className={css({
          textStyle: 'sm',
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          color: 'accent',
          marginBottom: 'clamp(20px, 3vw, 28px)',
        })}
      >
        Featured work
      </p>
      <h2
        className={css({
          fontFamily: 'display',
          fontSize: 'clamp(44px, 6.7vw, 96px)',
          fontWeight: 'normal',
          lineHeight: '0.92',
          letterSpacing: '0.005em',
          color: 'text',
          marginBottom: 'clamp(20px, 3vw, 32px)',
        })}
      >
        {project.title}
      </h2>
      <div
        className={css({
          display: 'grid',
          gridTemplateColumns: { base: '1fr', lg: '1.4fr 0.9fr' },
          gap: 'clamp(20px, 3vw, 40px)',
          alignItems: 'end',
        })}
      >
        <p
          className={css({
            textStyle: 'lede',
            lineHeight: '1.5',
            color: 'textMuted',
            maxWidth: '55ch',
          })}
        >
          {summary(project)}
        </p>
        <MetaList items={featuredMeta(project)} />
      </div>
      <div
        className={css({
          display: 'flex',
          flexWrap: 'wrap',
          columnGap: '6',
          marginTop: 'clamp(24px, 3vw, 32px)',
        })}
      >
        <a href={`/work/${project.slug}`} className={ruleLink}>
          Open the case →
        </a>
        {url ? (
          <a href={url} className={ruleLink}>
            Visit {project.title} →
          </a>
        ) : null}
      </div>
    </section>
  )
}
