import { css } from '../../../styled-system/css'
import { Reveal } from './Reveal'
import type { Project } from './projectFields'

// accentAlt for small type: accent lands near 4.2:1 on the light ground.
const label = css({
  fontFamily: 'display',
  fontSize: 'sm',
  fontVariant: 'small-caps',
  letterSpacing: 'wide',
  color: 'accentAlt',
  marginTop: '48px',
  marginBottom: '16px',
})

const prose = css({
  fontFamily: 'body',
  fontSize: 'base',
  lineHeight: '1.6',
  color: 'text',
  maxWidth: '58ch',
})

const outLink = css({
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: '44px',
  color: 'accentAlt',
  textDecoration: 'underline',
  textUnderlineOffset: '4px',
  fontFamily: 'display',
  fontSize: 'sm',
})

export function CaseStudy({ project }: { project: Project }) {
  const blocks = [
    ['Summary', project.description ?? ''],
    ['Problem', project.problem ?? ''],
    ['Approach', project.approach ?? ''],
    ['Outcome', project.outcome ?? ''],
  ].filter(([, v]) => Boolean(v))
  const links = [
    ['Visit the live project', project.liveUrl ?? ''],
    ['Source on GitHub', project.githubUrl ?? ''],
  ].filter(([, v]) => Boolean(v))
  const stack = project.stack ?? []
  return (
    <Reveal label="Case study">
      {blocks.map(([k, v]) => (
        <div key={k}>
          <div className={label}>{k}</div>
          <p className={prose}>{v}</p>
        </div>
      ))}
      <div className={label}>Stack</div>
      <div className={css({ display: 'flex', flexWrap: 'wrap', gap: '8px' })}>
        {stack.map((s) => (
          <span
            key={s}
            className={css({
              fontFamily: 'display',
              fontSize: 'sm',
              color: 'textMuted',
              borderWidth: '1px',
              borderStyle: 'solid',
              borderColor: 'borderStrong',
              paddingBlock: '6px',
              paddingInline: '12px',
            })}
          >
            {s}
          </span>
        ))}
      </div>
      <div
        className={css({ display: 'flex', flexWrap: 'wrap', columnGap: '24px', marginTop: '32px' })}
      >
        {links.map(([k, v]) => (
          <a key={k} href={v} className={outLink}>
            {k}
          </a>
        ))}
      </div>
    </Reveal>
  )
}
