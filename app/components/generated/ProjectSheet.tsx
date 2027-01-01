import { css, cx } from '../../../styled-system/css'
import { projects } from '../../content/projects'
import { groundClass } from './grounds'
import { MonthHead } from './MonthHead'
import { dayForYear, type ProjectMonth } from './months'
import { ProjectMonthGrid } from './ProjectMonthGrid'

const sheet = css({
  display: 'block',
  minWidth: '0',
  borderTopStyle: 'solid',
  borderTopColor: 'borderStrong',
  '&:hover h2': {
    textDecoration: 'underline',
    textDecorationThickness: '6px',
    textUnderlineOffset: '0.08em',
  },
})

const narrow = css({
  borderTopWidth: '3px',
  paddingTop: { base: '26px', xl: '30px' },
  paddingBottom: { base: '28px', xl: '36px' },
  paddingInline: { base: '16px', md: '28px', xl: '32px' },
  gridColumn: { base: '1 / -1', md: 'auto', xl: 'span 4' },
})

const wide = css({
  borderTopWidth: '0px',
  paddingTop: { base: '26px', xl: '34px' },
  paddingBottom: { base: '28px', xl: '36px' },
  paddingInline: { base: '16px', md: '28px', xl: '40px' },
  gridColumn: { base: '1 / -1', xl: '7 / 13' },
})

const EDGE = {
  none: '',
  tablet: css({
    borderLeftWidth: { base: '0px', md: '3px', xl: '0px' },
    borderLeftStyle: 'solid',
    borderLeftColor: 'borderStrong',
  }),
  desktop: css({
    borderLeftWidth: { base: '0px', xl: '3px' },
    borderLeftStyle: 'solid',
    borderLeftColor: 'borderStrong',
  }),
  both: css({
    borderLeftWidth: { base: '0px', md: '3px' },
    borderLeftStyle: 'solid',
    borderLeftColor: 'borderStrong',
  }),
}

const title = css({
  fontFamily: 'display',
  fontWeight: 'normal',
  textTransform: 'uppercase',
  lineHeight: '0.82',
  paddingTop: '4px',
  whiteSpace: 'nowrap',
})

const narrowTitle = css({
  fontSize: {
    base: 'min(100px, calc(24.6vw - 8px))',
    md: 'min(100px, calc(12.3vw - 15px))',
    xl: 'min(100px, calc(8.2vw - 17px))',
  },
  marginTop: '12px',
  marginBottom: '12px',
  marginLeft: '-2px',
})

const wideTitle = css({
  fontSize: {
    base: 'min(100px, calc(24.6vw - 8px))',
    md: '160px',
    xl: 'min(160px, calc(12.8vw - 21px))',
  },
  marginTop: { base: '12px', xl: '18px' },
  marginBottom: { base: '12px', xl: '22px' },
  marginLeft: { base: '-2px', xl: '-4px' },
})

export function ProjectSheet({ month }: { month: ProjectMonth }) {
  const project = projects.find((entry) => entry.slug === month.slug)
  if (!project) return null
  const isWide = month.ground === 'field'
  return (
    <a
      href={`/work/${project.slug}`}
      className={cx(sheet, groundClass[month.ground], EDGE[month.edge], isWide ? wide : narrow)}
    >
      <MonthHead name={month.name} meta={`${project.type}, ${project.year}`} field={isWide} />
      <h2 className={cx(title, isWide ? wideTitle : narrowTitle)}>{project.title}</h2>
      <ProjectMonthGrid
        month={month}
        ground={month.ground}
        circled={dayForYear(project.year)}
        wide={isWide}
      />
    </a>
  )
}
