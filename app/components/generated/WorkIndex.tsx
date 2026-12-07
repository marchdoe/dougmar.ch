import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'
import { Label } from './Label'

type Project = (typeof projects)[number]

function WorkRow({ project, n }: { project: Project; n: string }) {
  return (
    <a
      href={`/work/${project.slug}`}
      className={css({
        display: 'grid',
        gridTemplateColumns: { base: 'auto minmax(0, 1fr)', sm: 'auto minmax(0, 1fr) auto' },
        alignItems: 'baseline',
        columnGap: '4',
        rowGap: '1',
        paddingBlock: '4',
        borderBottomWidth: '1px',
        borderBottomStyle: 'solid',
        borderBottomColor: 'border',
        color: 'text',
        '&:hover [data-wt]': { color: 'accentAlt' },
      })}
    >
      <span
        className={css({
          color: 'accent',
          fontWeight: 'bold',
          textStyle: 'xs',
          letterSpacing: 'wide',
          fontVariantNumeric: 'tabular-nums',
        })}
      >
        {n}
      </span>
      <span
        data-wt=""
        className={css({
          fontFamily: 'display',
          fontWeight: 'bold',
          fontVariant: 'small-caps',
          letterSpacing: 'wide',
          textStyle: '2xl',
          lineHeight: 'tight',
          color: 'text',
          minWidth: '0',
        })}
      >
        {project.title}
      </span>
      <span
        className={css({
          gridColumn: { base: '2', sm: '3' },
          color: 'textMuted',
          textStyle: 'xs',
          letterSpacing: 'wide',
          fontVariantCaps: 'all-small-caps',
          textTransform: 'lowercase',
          whiteSpace: 'nowrap',
        })}
      >
        {project.type} · {project.year}
      </span>
    </a>
  )
}

function WorkGroup({ label, items, offset }: { label: string; items: Project[]; offset: number }) {
  return (
    <div>
      <Label
        className={css({
          color: 'textFaint',
          marginTop: offset === 0 ? '0' : '30px',
          marginBottom: '8px',
        })}
      >
        {label}
      </Label>
      {items.map((p, i) => (
        <WorkRow key={p.slug} project={p} n={String(offset + i + 1).padStart(2, '0')} />
      ))}
    </div>
  )
}

export function WorkIndex({
  selected,
  experiments,
}: {
  selected: Project[]
  experiments: Project[]
}) {
  return (
    <section
      aria-label="Selected work and experiments"
      className={css({
        bg: 'bgAlt',
        borderTopWidth: '1px',
        borderTopStyle: 'solid',
        borderTopColor: 'borderStrong',
        paddingTop: '52px',
        paddingBottom: '56px',
        paddingInline: 'clamp(20px, 6vw, 112px)',
        '@supports (animation-timeline: view())': {
          animationName: 'rise',
          animationTimeline: 'view()',
          animationRange: 'entry 0% entry 40%',
          animationFillMode: 'both',
        },
      })}
    >
      <WorkGroup label="Index, selected work" items={selected} offset={0} />
      <WorkGroup label="Index, experiments" items={experiments} offset={selected.length} />
    </section>
  )
}
