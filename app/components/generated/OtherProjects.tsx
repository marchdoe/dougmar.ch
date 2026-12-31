import { css } from '../../../styled-system/css'
import { projects } from '../../content/projects'

const list = css({
  gridColumn: '2',
  gridRow: '1 / span 2',
  minWidth: '0px',
  alignSelf: 'start',
  listStyle: 'none',
  marginRight: { base: '16px', md: '32px', xl: '48px' },
  paddingBottom: '48px',
  display: 'grid',
  gridTemplateColumns: {
    base: 'minmax(0, 1fr)',
    md: 'repeat(2, minmax(0, 1fr))',
    xl: 'repeat(3, minmax(0, 1fr))',
  },
  rowGap: { base: '14px', md: '40px' },
})

const item = css({ borderTop: '2px solid', borderTopColor: 'accent' })

const link = css({
  display: 'block',
  minHeight: '50px',
  paddingTop: '8px',
  paddingLeft: { base: '18px', md: '28px', xl: '24px' },
})

const title = css({
  display: 'block',
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: { base: '30px', md: '34px', xl: '2.3vw' },
  lineHeight: { base: '31px', md: '40px', xl: '1.2' },
  letterSpacing: '-0.02em',
  whiteSpace: 'nowrap',
  color: 'text',
  _groupHover: {
    textDecoration: 'underline',
    textDecorationThickness: '3px',
    textUnderlineOffset: '5px',
  },
})

const meta = css({
  display: 'block',
  fontSize: '14px',
  lineHeight: '18px',
  fontWeight: 'bold',
  color: 'textMuted',
})

// The remaining projects, newest first, hung in the lime beside the title.
export function OtherProjects({ slug }: { slug: string }) {
  const others = projects.filter((p) => p.slug !== slug).sort((a, b) => b.year - a.year)
  return (
    <ul aria-label="Other projects" className={list}>
      {others.map((p) => (
        <li key={p.slug} className={item}>
          <a href={`/work/${p.slug}`} className={`group ${link}`}>
            <span className={title}>{p.title}</span>
            <small className={meta}>
              {p.type}, {p.year}
            </small>
          </a>
        </li>
      ))}
    </ul>
  )
}
