import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'

type Proj = (typeof projects)[number]
type LinkItem = { label: string; url: string }

const lab = css({
  fontSize: '13px',
  fontWeight: 'bold',
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  color: 'fieldInkMuted',
  marginBottom: '10px',
})

export function StackCard({ project }: { project: Proj }) {
  const stack = project.stack ?? []
  const links = [
    { label: 'Live site', url: project.liveUrl },
    { label: 'Source on GitHub', url: project.githubUrl },
    { label: 'Project site', url: project.externalUrl },
  ].filter((l): l is LinkItem => Boolean(l.url))
  if (stack.length === 0 && links.length === 0) return null
  return (
    <section
      className={css({
        bg: 'field',
        color: 'fieldInk',
        marginTop: '48px',
        paddingTop: '24px',
        paddingBottom: '24px',
        paddingInline: { base: '20px', md: '28px' },
        display: 'grid',
        gridTemplateColumns: { base: '1fr', md: '1fr auto' },
        columnGap: '48px',
        rowGap: '20px',
      })}
    >
      <div>
        <div className={lab}>Stack</div>
        <div className={css({ display: 'flex', flexWrap: 'wrap', gap: '8px' })}>
          {stack.map((s) => (
            <span
              key={s}
              className={css({
                fontSize: '14px',
                fontWeight: 'bold',
                paddingBlock: '1',
                paddingInline: '10px',
                border: '1px solid',
                borderColor: 'fieldBorder',
              })}
            >
              {s}
            </span>
          ))}
        </div>
      </div>
      <div className={css({ display: 'flex', flexDirection: 'column' })}>
        {links.map((l) => (
          <a
            key={l.label}
            href={l.url}
            className={css({
              display: 'inline-flex',
              alignItems: 'center',
              minHeight: '44px',
              fontSize: '15px',
              fontWeight: 'bold',
              textDecoration: 'underline',
              textDecorationThickness: '2px',
              textUnderlineOffset: '5px',
            })}
          >
            {l.label}
          </a>
        ))}
      </div>
    </section>
  )
}
