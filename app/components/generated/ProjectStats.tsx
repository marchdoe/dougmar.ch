import { css } from '../../../styled-system/css'
import { projects } from '../../content/projects'

const table = css({
  width: '100%',
  borderCollapse: 'collapse',
  fontVariantNumeric: 'tabular-nums',
  '& th:last-child, & td:last-child': { textAlign: 'right' },
  '& th:first-child, & td:first-child': { width: { base: '60px', sm: '76px', xl: '84px' } },
  '& tbody tr:last-child td': { borderBottomWidth: '2px', borderBottomColor: 'borderStrong' },
  '& tbody tr:hover td': { bg: 'bgAlt' },
  '& tbody tr:hover td:nth-child(2) a': { color: 'accent' },
})

const th = css({
  textAlign: 'left',
  fontSize: '2xs',
  fontWeight: 'bold',
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  color: 'accentText',
  bg: 'accent',
  paddingTop: '7px',
  paddingBottom: '6px',
  paddingInline: { base: '12px', sm: '18px', xl: '22px' },
})

const td = css({
  padding: '0',
  borderBottom: '1px solid',
  borderBottomColor: 'border',
  verticalAlign: 'baseline',
})

const yr = css({
  display: 'block',
  minHeight: '44px',
  textDecoration: 'none',
  fontSize: '15px',
  fontWeight: 'bold',
  lineHeight: '1.5',
  color: 'textMuted',
  paddingTop: '11px',
  paddingBottom: '10px',
  paddingLeft: { base: '12px', sm: '18px', xl: '22px' },
  paddingRight: '0',
})

const pj = css({
  display: 'block',
  minHeight: '44px',
  textDecoration: 'none',
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: { base: '21px', xl: '23px' },
  lineHeight: '1.1',
  letterSpacing: '-0.01em',
  color: 'text',
  paddingTop: { base: '12px', xl: '13px' },
  paddingBottom: { base: '11px', xl: '12px' },
  paddingLeft: '6px',
  paddingRight: { base: '12px', sm: '18px', xl: '22px' },
})

const ty = css({
  display: 'block',
  minHeight: '44px',
  textDecoration: 'none',
  fontSize: '14px',
  lineHeight: '1.6',
  color: 'textMuted',
  paddingTop: { base: '11px', xl: '12px' },
  paddingBottom: { base: '10px', xl: '11px' },
  paddingInline: { base: '12px', sm: '18px', xl: '22px' },
})

export function ProjectStats() {
  return (
    <table className={table}>
      <thead>
        <tr>
          <th scope="col" className={th}>
            Yr
          </th>
          <th scope="col" className={th}>
            Project
          </th>
          <th scope="col" className={th}>
            Type
          </th>
        </tr>
      </thead>
      <tbody>
        {projects.map((p) => (
          <tr key={p.slug}>
            <td className={td}>
              <a href={`/work/${p.slug}`} className={yr}>
                {p.year}
              </a>
            </td>
            <td className={td}>
              <a href={`/work/${p.slug}`} className={pj}>
                {p.title}
              </a>
            </td>
            <td className={td}>
              <a href={`/work/${p.slug}`} className={ty}>
                {p.type}
              </a>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
