import { css } from '../../../styled-system/css'
import { featuredProject } from '../../content/projects'

export function FeaturedProject() {
  const f = featuredProject
  if (!f) return null
  return (
    <div
      className={css({
        display: 'grid',
        gridTemplateColumns: { base: '1fr', lg: '1.1fr 1fr' },
        alignItems: { lg: 'end' },
        gap: { base: '4', lg: '6' },
        borderTopWidth: '1px',
        borderTopStyle: 'solid',
        borderTopColor: 'border',
        paddingTop: '5',
        marginBottom: { base: '6', md: '7' },
      })}
    >
      <div className={css({ minWidth: '0' })}>
        <span
          className={css({
            display: 'block',
            fontWeight: 'bold',
            textTransform: 'uppercase',
            textStyle: '2xs',
            letterSpacing: 'wider',
            color: 'accent',
            marginBottom: '3',
          })}
        >
          Featured
        </span>
        {/* mockup sets the featured title at 40px on phone and 84px wide */}
        <h2
          className={css({
            fontFamily: 'display',
            fontWeight: 'bold',
            textStyle: 'xl',
            fontSize: { base: '40px', lg: '84px' },
            lineHeight: 'tight',
            color: 'text',
          })}
        >
          {f.title}
        </h2>
        <div
          className={css({
            fontWeight: 'bold',
            textTransform: 'uppercase',
            textStyle: 'xs',
            letterSpacing: 'wide',
            color: 'textMuted',
            marginTop: '3',
          })}
        >
          {f.type} · {f.year}
        </div>
      </div>
      <div className={css({ minWidth: '0' })}>
        <p
          className={css({
            textStyle: 'base',
            lineHeight: 'loose',
            color: 'textMuted',
            maxWidth: '50ch',
          })}
        >
          {f.problem ?? ''}
        </p>
        <a
          href={f.externalUrl ?? `/work/${f.slug}`}
          className={css({
            fontWeight: 'bold',
            textStyle: 'sm',
            letterSpacing: 'wide',
            color: 'accent',
            marginTop: '4',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '2',
            minHeight: '44px',
            _hover: { boxShadow: 'inset 0 -1px 0 currentColor' },
          })}
        >
          Open the project →
        </a>
      </div>
    </div>
  )
}
