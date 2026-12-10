import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'

type Project = (typeof projects)[number]

const headSelected = css({
  textStyle: '2xs',
  letterSpacing: '0.16em',
  textTransform: 'uppercase',
  color: 'accent',
  fontWeight: 'semibold',
  paddingBottom: '12px',
  borderBottomWidth: '1px',
  borderBottomStyle: 'solid',
  borderBottomColor: 'borderStrong',
})

const headExperiments = css({
  textStyle: '2xs',
  letterSpacing: '0.16em',
  textTransform: 'uppercase',
  color: 'textMuted',
  fontWeight: 'semibold',
  marginTop: '40px',
  marginBottom: '4px',
})

const row = css({
  display: 'grid',
  gridTemplateColumns: { base: '1fr auto', md: 'minmax(0, 1fr) 180px 80px' },
  rowGap: '8px',
  columnGap: '20px',
  alignItems: 'baseline',
  paddingBlock: '16px',
  borderBottomWidth: '1px',
  borderBottomStyle: 'solid',
  borderBottomColor: 'border',
  minHeight: '44px',
  textDecoration: 'none',
  _hover: { textDecoration: 'none' },
  '&:hover [data-title]': { color: 'accent' },
})

function rowHref(project: Project, external: boolean): string {
  return external && project.externalUrl ? project.externalUrl : `/work/${project.slug}`
}

export function IndexList({
  kind,
  label,
  items,
}: {
  kind: 'selected' | 'experiments'
  label: string
  items: Project[]
}) {
  const isExperiments = kind === 'experiments'
  return (
    <div>
      <div className={isExperiments ? headExperiments : headSelected}>{label}</div>
      {items.map((project) => (
        <a key={project.slug} href={rowHref(project, isExperiments)} className={row}>
          <div
            data-title=""
            className={css({
              fontFamily: 'display',
              fontWeight: 'bold',
              fontSize: 'clamp(20px, 2.6vw, 30px)',
              letterSpacing: '-0.01em',
              lineHeight: '1.05',
              color: 'text',
            })}
          >
            {project.title}
          </div>
          <div
            className={css({
              textStyle: '2xs',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: 'textFaint',
              marginTop: { base: '4px', md: '0' },
              justifySelf: 'start',
              gridColumn: { base: '1', md: 'auto' },
              gridRow: { base: '2', md: 'auto' },
            })}
          >
            {project.type}
          </div>
          <div
            className={css({
              fontFamily: 'display',
              fontWeight: 'normal',
              fontStyle: 'italic',
              fontSize: '18px',
              color: 'textMuted',
              justifySelf: 'end',
              gridColumn: { base: '2', md: 'auto' },
              gridRow: { base: '1', md: 'auto' },
            })}
          >
            {project.year}
          </div>
        </a>
      ))}
    </div>
  )
}
