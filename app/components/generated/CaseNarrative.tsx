import { css } from '../../../styled-system/css'
import type { Project } from './caseFields'

const block = css({ '& + &': { marginTop: '48px' } })
const heading = css({
  fontFamily: 'display',
  fontWeight: 'normal',
  fontSize: '36px',
  lineHeight: '1',
  letterSpacing: '0.01em',
  textTransform: 'uppercase',
  marginBottom: '12px',
  color: 'text',
})
const body = css({
  fontSize: { base: '17px', lg: '18px' },
  lineHeight: '1.55',
  maxWidth: '30em',
  color: 'text',
})

export function CaseNarrative({ project }: { project: Project }) {
  const raw: [string, string | undefined][] = [
    ['Overview', project.description],
    ['Problem', project.problem],
    ['Approach', project.approach],
    ['Outcome', project.outcome],
  ]
  const blocks = raw.filter((b): b is [string, string] => typeof b[1] === 'string' && b[1] !== '')
  return (
    <div>
      {blocks.map(([title, text]) => (
        <div key={title} className={block}>
          <h2 className={heading}>{title}</h2>
          <p className={body}>{text}</p>
        </div>
      ))}
    </div>
  )
}
