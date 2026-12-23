import { css } from '../../../styled-system/css'
import { Label } from './Label'
import type { CaseItem } from './shared'

export function FactBox({ project }: { project: CaseItem }) {
  const rows: Array<[string, string | undefined]> = [
    ['Role', project.role],
    ['Timeline', project.timeline],
    ['Status', project.status],
    ['Stack', project.stack?.join(', ')],
  ]
  return (
    <aside
      aria-label="Facts"
      className={css({
        bg: 'surface',
        border: '1px solid',
        borderColor: 'borderStrong',
        paddingBlock: '4',
        paddingInline: '4',
      })}
    >
      <Label red block className={css({ marginBottom: '2' })}>
        The facts
      </Label>
      <dl>
        {rows
          .filter((r): r is [string, string] => Boolean(r[1]))
          .map((r) => (
            <div
              key={r[0]}
              className={css({
                borderTop: '1px solid',
                borderTopColor: 'border',
                paddingBlock: '3',
              })}
            >
              <dt>
                <Label>{r[0]}</Label>
              </dt>
              <dd className={css({ textStyle: 'base', marginTop: '1' })}>{r[1]}</dd>
            </div>
          ))}
      </dl>
      {project.liveUrl ? (
        <a
          href={project.liveUrl}
          className={css({
            display: 'inline-flex',
            alignItems: 'center',
            minHeight: '44px',
            marginTop: '2',
            fontWeight: 'bold',
            color: 'accent',
            textStyle: 'sm',
            borderBottom: '2px solid',
            borderBottomColor: 'accent',
          })}
        >
          Visit the live site
        </a>
      ) : null}
    </aside>
  )
}
