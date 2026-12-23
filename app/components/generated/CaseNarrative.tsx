import { css } from '../../../styled-system/css'
import { type CaseItem, plain } from './shared'

const head = css({
  fontFamily: 'display',
  fontWeight: 'bold',
  textStyle: 'lg',
  lineHeight: '1.1',
  borderTop: '2px solid',
  borderTopColor: 'borderStrong',
  paddingTop: '2',
  marginTop: '6',
  marginBottom: '4',
})

export function CaseNarrative({ project }: { project: CaseItem }) {
  const parts: Array<[string, string | undefined]> = [
    ['Problem', project.problem],
    ['Approach', project.approach],
    ['Outcome', project.outcome],
  ]
  return (
    <article>
      {parts
        .filter((p): p is [string, string] => Boolean(p[1]))
        .map((p) => (
          <div key={p[0]}>
            <h2 className={head}>{p[0]}</h2>
            <p className={css({ textStyle: 'lede', lineHeight: '1.55', maxWidth: '46ch' })}>
              {plain(p[1])}
            </p>
          </div>
        ))}
    </article>
  )
}
