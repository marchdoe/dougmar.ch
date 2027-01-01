import { css } from '../../../styled-system/css'
import type { CaseProject } from './months'
import { SheetRow } from './SheetRow'

const list = css({
  display: 'grid',
  gridTemplateColumns: { base: 'minmax(0, 1fr)', xl: 'minmax(0, 1fr) minmax(0, 1fr)' },
  columnGap: '32px',
})

const item = css({
  borderTop: '1px solid',
  borderTopColor: 'borderStrong',
  paddingTop: '12px',
  paddingBottom: '20px',
})

const label = css({ fontSize: '14px', fontWeight: '600', color: 'textFaint' })
const value = css({ fontSize: '18px', lineHeight: '1.5', maxWidth: '45ch' })

export function CaseFacts({ project }: { project: CaseProject }) {
  const facts = [
    { name: 'Role', text: project.role },
    { name: 'Timeline', text: project.timeline },
    { name: 'Status', text: project.status },
    { name: 'Stack', text: project.stack?.join(', ') },
  ].filter((fact) => fact.text)
  if (facts.length === 0) return null
  return (
    <SheetRow head="Details" ground="bgAlt">
      <dl className={list}>
        {facts.map((fact) => (
          <div key={fact.name} className={item}>
            <dt className={label}>{fact.name}</dt>
            <dd className={value}>{fact.text}</dd>
          </div>
        ))}
      </dl>
    </SheetRow>
  )
}
