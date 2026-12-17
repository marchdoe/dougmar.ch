import { css } from '../../../styled-system/css'
import { type ProjectRecord, textField } from './chapters'

export function CaseMeta({ project }: { project: ProjectRecord }) {
  const rows = [
    { label: 'Role', value: project.role ?? '' },
    { label: 'Timeline', value: textField(project, 'timeline') },
    { label: 'Status', value: textField(project, 'status') },
    { label: 'Type', value: String(project.type) },
    { label: 'Year', value: String(project.year) },
  ].filter((r) => r.value)
  return (
    <dl
      className={css({
        minWidth: '0',
        bg: 'surface',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: 'border',
        alignSelf: 'start',
      })}
    >
      {rows.map((r) => (
        <div
          key={r.label}
          className={css({
            paddingBlock: '12px',
            paddingInline: '16px',
            borderBottom: '1px solid',
            borderBottomColor: 'border',
          })}
        >
          <dt
            className={css({
              fontSize: '2xs',
              fontWeight: 'bold',
              letterSpacing: 'wider',
              textTransform: 'uppercase',
              color: 'textMuted',
            })}
          >
            {r.label}
          </dt>
          <dd
            className={css({
              fontFamily: 'display',
              fontStyle: 'italic',
              fontWeight: 'bold',
              fontSize: 'md',
              lineHeight: '1.2',
              marginTop: '4px',
              color: 'text',
              overflowWrap: 'break-word',
            })}
          >
            {r.value}
          </dd>
        </div>
      ))}
    </dl>
  )
}
