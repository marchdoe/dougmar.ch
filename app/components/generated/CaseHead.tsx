import { css } from '../../../styled-system/css'
import { Label } from './Label'
import { type CaseItem, firstSentence, joinParts, plain } from './shared'

const fullTitle = css({
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: { base: '2xl', md: '4xl', xl: '5xl' },
  lineHeight: '0.92',
  letterSpacing: 'tight',
})

const briefTitle = css({
  fontFamily: 'display',
  fontWeight: 'bold',
  textStyle: '3xl',
  lineHeight: '0.95',
  letterSpacing: 'tight',
})

export function CaseHead({ project }: { project: CaseItem }) {
  const lead = firstSentence(plain(project.problem))
  return (
    <section
      className={css({
        paddingTop: '6',
        paddingBottom: '6',
        borderBottom: '1px solid',
        borderBottomColor: 'borderStrong',
      })}
    >
      <Label red block className={css({ marginBottom: '3' })}>
        {joinParts([project.type, String(project.year)])}
      </Label>
      <h1 className={project.depth === 'lightweight' ? briefTitle : fullTitle}>{project.title}</h1>
      {lead ? (
        <p
          className={css({
            fontFamily: 'display',
            fontStyle: 'italic',
            fontSize: 'lg',
            lineHeight: '1.35',
            maxWidth: '48ch',
            marginTop: '5',
          })}
        >
          {lead}
        </p>
      ) : null}
    </section>
  )
}
