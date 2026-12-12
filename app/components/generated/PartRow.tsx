import { css } from '../../../styled-system/css'
import type { Project } from './parts'

const item = css({ bg: 'bg' })

const row = css({
  display: 'grid',
  gridTemplateColumns: {
    base: '44px minmax(0, 1fr) auto',
    md: '56px minmax(0, 1fr) 160px 90px',
    xl: '72px minmax(0, 1fr) 220px 120px',
  },
  gridTemplateAreas: { base: '"b name name" "b type year"', md: '"b name type year"' },
  columnGap: '12px',
  alignItems: 'center',
  paddingBlock: '14px',
  paddingInline: { base: '14px', md: '20px', xl: '28px' },
  minHeight: { base: '76px', xl: '92px' },
  color: 'text',
  _hover: { bg: 'surface' },
})

const rowLead = css({
  display: 'grid',
  gridTemplateColumns: {
    base: '44px minmax(0, 1fr) auto',
    md: '56px minmax(0, 1fr) 160px 90px',
    xl: '72px minmax(0, 1fr) 220px 120px',
  },
  gridTemplateAreas: { base: '"b name name" "b type year"', md: '"b name type year"' },
  columnGap: '12px',
  alignItems: 'center',
  paddingBlock: '14px',
  paddingInline: { base: '14px', md: '20px', xl: '28px' },
  minHeight: { base: '104px', md: '132px', xl: '168px' },
  color: 'text',
  _hover: { bg: 'surface' },
})

const balloon = css({
  gridArea: 'b',
  width: { base: '40px', md: '44px' },
  height: { base: '40px', md: '44px' },
  border: '2px solid',
  borderColor: 'borderStrong',
  borderRadius: 'full',
  display: 'grid',
  placeItems: 'center',
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: 'sm',
  lineHeight: '1',
})

const name = css({
  gridArea: 'name',
  fontFamily: 'display',
  fontStyle: 'italic',
  fontWeight: 'bold',
  fontSize: { base: '30px', md: '2xl', xl: '3xl' },
  lineHeight: { base: '1', md: '0.95' },
  letterSpacing: 'tight',
})

const nameLead = css({
  gridArea: 'name',
  fontFamily: 'display',
  fontStyle: 'italic',
  fontWeight: 'bold',
  fontSize: { base: '40px', md: '2xl', xl: 'hero' },
  lineHeight: { base: '0.95', md: '0.9' },
  letterSpacing: 'tight',
})

const type = css({
  gridArea: 'type',
  fontFamily: 'display',
  fontWeight: 'semibold',
  fontSize: { base: '2xs', md: 'xs' },
  letterSpacing: 'wider',
  textTransform: 'uppercase',
  color: 'textMuted',
  marginTop: { base: '6px', md: '0px' },
})

const year = css({
  gridArea: 'year',
  fontFamily: 'display',
  fontWeight: 'semibold',
  fontSize: { base: 'sm', md: 'md', xl: 'lg' },
  fontVariantNumeric: 'tabular-nums',
  textAlign: 'right',
  marginTop: { base: '6px', md: '0px' },
})

type Props = { n: number; project: Project; lead: boolean }

export function PartRow({ n, project, lead }: Props) {
  return (
    <li className={item}>
      <a href={`/work/${project.slug}`} className={lead ? rowLead : row}>
        <span className={balloon}>{n}</span>
        <span className={lead ? nameLead : name}>{project.title}</span>
        <span className={type}>{project.type}</span>
        <span className={year}>{project.year}</span>
      </a>
    </li>
  )
}
