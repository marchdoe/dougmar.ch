import { css } from '../../../styled-system/css'
import { type Project, field } from './caseFields'

const grid = css({
  display: 'grid',
  gridTemplateColumns: { base: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))' },
  rowGap: '16px',
  columnGap: '24px',
})

// Mockup #D6E6F2 has no token; accentText is the nearest ink on the accent plaque.
const term = css({
  fontSize: '12px',
  fontWeight: '600',
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  color: 'accentText',
})
const value = css({ fontSize: '17px', lineHeight: '1.4', marginTop: '4px' })
const link = css({
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: '44px',
  marginTop: '16px',
  fontSize: '15px',
  fontWeight: '700',
  color: 'accentText',
  borderBottom: '2px solid',
  borderBottomColor: 'accentText',
})

export function CaseMeta({ project }: { project: Project }) {
  const cells: [string, string][] = [
    ['Type', project.type],
    ['Role', project.role ?? ''],
    ['Timeline', field(project, 'timeline')],
    ['Status', field(project, 'status')],
  ]
  const live = project.liveUrl ?? project.externalUrl
  return (
    <div>
      <dl className={grid}>
        {cells
          .filter(([, v]) => v !== '')
          .map(([k, v]) => (
            <div key={k}>
              <dt className={term}>{k}</dt>
              <dd className={value}>{v}</dd>
            </div>
          ))}
      </dl>
      {live ? (
        <a href={live} className={link}>
          Visit the live project
        </a>
      ) : null}
    </div>
  )
}
