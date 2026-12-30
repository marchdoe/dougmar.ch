import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'

type Project = (typeof projects)[number]

// The mockup sets these names on their own clamp, sized so the longest one fits
// half of a 360px sheet, so the size is written out here and not taken from the ramp.
const circleName = css({
  fontFamily: 'display',
  fontWeight: 'normal',
  fontSize: 'clamp(34px, calc(19px + 4.17vw), 79px)',
  lineHeight: '1.08',
  whiteSpace: 'nowrap',
  'a:hover &': { color: 'accent' },
})

const netName = css({
  display: 'block',
  fontFamily: 'display',
  fontWeight: 'normal',
  fontSize: { base: '28px', sm: '48px', xl: 'clamp(56px, 5vw, 72px)' },
  lineHeight: '1.08',
  whiteSpace: 'nowrap',
  'a:hover &': { color: 'accent' },
})

export function ProjectLabel({ project, byNet = false }: { project: Project; byNet?: boolean }) {
  return (
    <>
      <span className={byNet ? netName : circleName}>{project.title}</span>
      <span
        className={css({
          display: 'block',
          fontSize: { base: '14px', xl: '16px' },
          fontWeight: '600',
          lineHeight: '1.35',
          color: 'textMuted',
        })}
      >
        {`${project.type}, ${project.year}`}
      </span>
    </>
  )
}
