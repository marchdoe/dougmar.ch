import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'
import { CaseLinks } from './CaseLinks'
import { RevealSection } from './RevealSection'
import { textField } from './caseFields'

type Item = (typeof projects)[number]

const labelCls = css({
  paddingTop: '6',
  marginBottom: '3',
  fontSize: 'md',
  fontVariant: 'small-caps',
  textTransform: 'lowercase',
  letterSpacing: 'wider',
  color: 'textMuted',
  borderBottomWidth: '1px',
  borderBottomStyle: 'solid',
  borderBottomColor: 'borderStrong',
})

export function CaseBody({ project }: { project: Item }) {
  const blocks = [
    { label: 'Summary', body: textField(project, 'description') },
    { label: 'Problem', body: textField(project, 'problem') },
    { label: 'Approach', body: textField(project, 'approach') },
    { label: 'Outcome', body: textField(project, 'outcome') },
  ].filter((b) => b.body)
  const stack = project.stack ?? []
  return (
    <RevealSection>
      <div
        className={css({
          paddingTop: { base: '24px', lg: '40px' },
          paddingBottom: { base: '48px', lg: '64px' },
          paddingInline: { base: '5vw', lg: '6vw' },
        })}
      >
        <div
          className={css({
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            columnGap: '40px',
          })}
        >
          {blocks.map((b) => (
            <div key={b.label}>
              <h2 className={labelCls}>{b.label}</h2>
              <p
                className={css({
                  fontSize: 'base',
                  lineHeight: 'normal',
                  color: 'text',
                  maxWidth: '50ch',
                })}
              >
                {b.body}
              </p>
            </div>
          ))}
        </div>
        {stack.length > 0 ? (
          <div>
            <h2 className={labelCls}>Stack</h2>
            <ul
              className={css({
                display: 'flex',
                flexWrap: 'wrap',
                gap: '8px',
                listStyle: 'none',
                margin: '0',
                padding: '0',
              })}
            >
              {stack.map((s) => (
                <li
                  key={s}
                  className={css({
                    fontSize: 'sm',
                    color: 'text',
                    borderWidth: '1px',
                    borderStyle: 'solid',
                    borderColor: 'border',
                    borderRadius: 'sm',
                    paddingBlock: '6px',
                    paddingInline: '10px',
                  })}
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        <CaseLinks project={project} />
      </div>
    </RevealSection>
  )
}
