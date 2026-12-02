import { css } from '../../../styled-system/css'
import type { Project } from './fields'
import { IndexRow } from './IndexRow'

type Row = { project: Project; href: string }

export function IndexGroup({ label, rows }: { label: string; rows: Row[] }) {
  return (
    <div>
      <p
        className={css({
          textStyle: '2xs',
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          color: 'accent',
          marginBottom: 'clamp(8px, 1.5vw, 12px)',
        })}
      >
        {label}
      </p>
      <div
        className={css({
          display: 'grid',
          gridTemplateColumns: { base: '1fr', lg: 'repeat(auto-fit, minmax(300px, 1fr))' },
          columnGap: { lg: 'clamp(32px, 4vw, 64px)' },
          borderTopWidth: '1px',
          borderTopStyle: 'solid',
          borderTopColor: 'borderStrong',
        })}
      >
        {rows.map((row) => (
          <IndexRow key={row.project.slug} project={row.project} href={row.href} />
        ))}
      </div>
    </div>
  )
}
