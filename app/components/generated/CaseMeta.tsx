import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'

type Project = (typeof projects)[number]

// On the phone the 112px bar is too narrow for these words, so the list opens
// the lime side. From 768px up it sits low in the cobalt bar.
const list = css({
  gridColumn: { base: '2', md: '1' },
  gridRow: { base: '1', md: '2' },
  minWidth: '0px',
  paddingTop: { base: '24px', md: '16px' },
  paddingBottom: { base: '0px', md: '56px' },
  paddingLeft: { base: '18px', md: '32px', xl: '48px' },
  paddingRight: { base: '16px', xl: '48px' },
  display: 'flex',
  flexDirection: 'column',
  gap: '14px',
})

const term = css({
  fontSize: '14px',
  lineHeight: '20px',
  fontWeight: 'bold',
  color: { base: 'textMuted', md: 'accentText' },
})

const detail = css({
  maxWidth: '45ch',
  fontSize: '16px',
  lineHeight: '24px',
  color: { base: 'text', md: 'accentText' },
})

export function CaseMeta({ project }: { project: Project }) {
  const rows = [
    { label: 'Type', value: project.type },
    { label: 'Year', value: String(project.year) },
    { label: 'Role', value: project.role },
    { label: 'Timeline', value: project.timeline },
    { label: 'Status', value: project.status },
    { label: 'Stack', value: project.stack?.join(', ') },
  ]
  return (
    <dl className={list}>
      {rows.map(({ label, value }) =>
        value ? (
          <div key={label}>
            <dt className={term}>{label}</dt>
            <dd className={detail}>{value}</dd>
          </div>
        ) : null
      )}
    </dl>
  )
}
