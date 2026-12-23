import { css } from '../../../styled-system/css'
import { Label } from './Label'
import { type WorkItem, joinParts } from './shared'

const midCls = css({
  display: 'block',
  paddingTop: { base: '18px', xl: '22px' },
  paddingBottom: { base: '20px', xl: '26px' },
  borderBottom: '1px solid',
  borderBottomColor: 'border',
  gridColumn: { xl: '7 / span 6' },
  paddingLeft: { base: '0', xl: '36px' },
  minWidth: '0',
  '&:hover h3': { color: 'accent' },
})

const briefFirst = css({
  display: 'block',
  paddingTop: { base: '18px', xl: '22px' },
  paddingBottom: { base: '20px', xl: '26px' },
  borderBottomWidth: { base: '1px', xl: '0' },
  borderBottomStyle: 'solid',
  borderBottomColor: 'border',
  gridColumn: { xl: 'span 4' },
  paddingRight: { base: '0', xl: '36px' },
  minWidth: '0',
  '&:hover h3': { color: 'accent' },
})

const briefRest = css({
  display: 'block',
  paddingTop: { base: '18px', xl: '22px' },
  paddingBottom: { base: '20px', xl: '26px' },
  borderBottomWidth: { base: '1px', xl: '0' },
  borderBottomStyle: 'solid',
  borderBottomColor: 'border',
  gridColumn: { xl: 'span 4' },
  paddingRight: { base: '0', xl: '36px' },
  borderLeftWidth: { base: '0', xl: '1px' },
  borderLeftStyle: 'solid',
  borderLeftColor: 'border',
  paddingLeft: { base: '0', xl: '36px' },
  minWidth: '0',
  '&:hover h3': { color: 'accent' },
})

const labelGap = css({ marginBottom: '6px' })

export function MidStory({ project }: { project: WorkItem }) {
  return (
    <a href={`/work/${project.slug}`} className={midCls}>
      <Label block className={labelGap}>
        {joinParts([project.type, String(project.year)])}
      </Label>
      {/* steps to xl in the half column between md and xl so the title holds its track */}
      <h3
        className={css({
          fontFamily: 'display',
          fontWeight: 'bold',
          fontSize: { base: '2xl', md: 'xl', xl: '2xl' },
          lineHeight: '0.98',
          letterSpacing: 'tight',
        })}
      >
        {project.title}
      </h3>
    </a>
  )
}

export function BriefStory({ project, first }: { project: WorkItem; first: boolean }) {
  return (
    <a href={`/work/${project.slug}`} className={first ? briefFirst : briefRest}>
      <Label block className={labelGap}>
        {joinParts([project.type, String(project.year)])}
      </Label>
      <h3
        className={css({
          fontFamily: 'display',
          fontWeight: 'bold',
          fontSize: { base: 'lg', xl: 'xl' },
          lineHeight: '0.98',
          letterSpacing: 'tight',
        })}
      >
        {project.title}
      </h3>
    </a>
  )
}
