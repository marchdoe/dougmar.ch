import { css, cx } from '../../../styled-system/css'
import { type Project, caseMeta, narrative } from './fields'
import { MetaList } from './MetaList'
import { reveal } from './reveal'

export function CaseNarrative({ project }: { project: Project }) {
  return (
    <section
      className={cx(
        reveal,
        css({
          bg: 'bgAlt',
          paddingBlock: 'clamp(48px, 7vw, 96px)',
          paddingInline: 'clamp(24px, 6vw, 112px)',
          borderTopWidth: '1px',
          borderTopStyle: 'solid',
          borderTopColor: 'border',
        })
      )}
    >
      <div className={css({ marginBottom: 'clamp(32px, 4vw, 56px)' })}>
        <MetaList items={caseMeta(project)} />
      </div>
      {narrative(project).map((part) => (
        <div
          key={part.label}
          className={css({
            display: 'grid',
            gridTemplateColumns: { base: '1fr', lg: '1fr 2fr' },
            gap: '4',
            paddingBlock: 'clamp(24px, 3vw, 40px)',
            borderTopWidth: '1px',
            borderTopStyle: 'solid',
            borderTopColor: 'borderStrong',
          })}
        >
          <h2 className={css({ textStyle: 'lg', color: 'text' })}>{part.label}</h2>
          <p
            className={css({
              textStyle: 'lede',
              lineHeight: '1.5',
              color: 'textMuted',
              maxWidth: '58ch',
            })}
          >
            {part.value}
          </p>
        </div>
      ))}
    </section>
  )
}
