import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'
import { CaseLinks } from './CaseLinks'
import { Reveal } from './Reveal'

type Project = (typeof projects)[number]

export function CaseBody({ project }: { project: Project }) {
  const lede = project.description ?? project.problem ?? ''
  const blocks = [
    { label: 'Problem', text: project.problem ?? '' },
    { label: 'Approach', text: project.approach ?? '' },
    { label: 'Outcome', text: project.outcome ?? '' },
  ].filter((block) => block.text !== '')
  const stack = project.stack ?? []
  return (
    <Reveal label="Case study">
      <div
        className={css({
          paddingTop: { base: '48px', md: '72px' },
          paddingBottom: { base: '56px', md: '96px' },
          paddingInline: { base: '24px', md: '5vw' },
        })}
      >
        <p className={css({ textStyle: 'lede', maxWidth: '48ch', color: 'text' })}>{lede}</p>
        {blocks.map((block) => (
          <div
            key={block.label}
            className={css({
              display: 'grid',
              gridTemplateColumns: { base: '1fr', md: '200px minmax(0, 1fr)', lg: '1fr 2fr' },
              columnGap: '32px',
              rowGap: '8px',
              marginTop: '64px',
              paddingTop: '20px',
              borderTopWidth: '1px',
              borderTopStyle: 'solid',
              borderTopColor: 'borderStrong',
            })}
          >
            <span
              className={css({
                fontFamily: { base: 'body', lg: 'display' },
                fontSize: { base: '12px', lg: 'xl' },
                fontWeight: 'bold',
                letterSpacing: { base: '0.12em', lg: '0.01em' },
                textTransform: 'uppercase',
                lineHeight: 'tight',
                color: { base: 'accent', _dark: 'accentAlt' },
              })}
            >
              {block.label}
            </span>
            <p
              className={css({
                fontSize: 'base',
                lineHeight: '1.6',
                maxWidth: '48ch',
                color: 'text',
              })}
            >
              {block.text}
            </p>
          </div>
        ))}
        <div
          className={css({
            display: 'flex',
            flexWrap: 'wrap',
            rowGap: '2',
            columnGap: '2',
            marginTop: '48px',
          })}
        >
          {stack.map((item) => (
            <span
              key={item}
              className={css({
                fontSize: 'sm',
                fontWeight: 'bold',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                paddingBlock: '1',
                paddingInline: '3',
                borderWidth: '1px',
                borderStyle: 'solid',
                borderColor: 'border',
              })}
            >
              {item}
            </span>
          ))}
        </div>
        <CaseLinks project={project} />
      </div>
    </Reveal>
  )
}
