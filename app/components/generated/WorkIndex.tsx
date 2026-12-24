import { css } from '../../../styled-system/css'
import { experiments, featuredProject, selectedWork } from '../../content/projects'
import { SectionHead } from './SectionHead'

const rows = [featuredProject, ...selectedWork, ...experiments].filter(
  (p): p is NonNullable<typeof p> => p !== undefined
)
const years = rows.map((p) => p.year)
const span = `${rows.length} checked, ${Math.min(...years)}–${Math.max(...years)}`

const liCls = css({
  borderBottom: '1px solid',
  borderBottomColor: 'border',
  '&:nth-child(2n) [data-ok]': { transform: 'rotate(6deg)' },
  '&:nth-child(3n) [data-ok]': { transform: 'rotate(-3deg)' },
})

const aCls = css({
  display: 'grid',
  gridTemplateColumns: {
    base: '30px 1fr 48px',
    md: '48px 1fr 150px 70px 56px',
    xl: '64px 1fr 200px 90px 64px',
  },
  gridTemplateAreas: { base: '"n t ok" "n m ok"', md: '"n t m yr ok"' },
  columnGap: '10px',
  alignItems: 'center',
  paddingBlock: { base: '14px', xl: '16px' },
  minHeight: '60px',
  textDecoration: 'none',
  color: 'text',
  _hover: { color: 'text' },
  '&:hover [data-t]': { color: 'accent' },
  '&:hover [data-ok]': { bg: 'accent', color: 'accentText' },
})

export function WorkIndex() {
  return (
    <section aria-labelledby="work-h" className={css({ marginTop: { base: '56px', xl: '72px' } })}>
      <SectionHead id="work-h" title="Work" note={span} />
      <ol className={css({ listStyle: 'none', margin: '0px', padding: '0px' })}>
        {rows.map((p, i) => (
          <li key={p.slug} className={liCls}>
            <a href={`/work/${p.slug}`} className={aCls}>
              <span
                className={css({
                  gridArea: 'n',
                  alignSelf: { base: 'start', md: 'center' },
                  paddingTop: { base: '6px', md: '0px' },
                  fontFamily: 'display',
                  fontSize: '13px',
                  color: 'textFaint',
                })}
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <span
                data-t=""
                className={css({
                  gridArea: 't',
                  minWidth: '0px',
                  fontFamily: 'display',
                  fontWeight: 'bold',
                  fontSize: { base: '28px', md: '36px', xl: '48px' },
                  lineHeight: '1.1',
                  letterSpacing: '-0.03em',
                })}
              >
                {p.title}
              </span>
              <span className={css({ gridArea: 'm', fontSize: '15px', color: 'textMuted' })}>
                {p.type}
                <span className={css({ display: { base: 'inline', md: 'none' } })}>, {p.year}</span>
              </span>
              <span
                className={css({
                  gridArea: 'yr',
                  display: { base: 'none', md: 'block' },
                  fontFamily: 'display',
                  fontSize: '15px',
                })}
              >
                {p.year}
              </span>
              <span
                data-ok=""
                className={css({
                  gridArea: 'ok',
                  justifySelf: 'end',
                  width: { base: '44px', xl: '52px' },
                  height: { base: '44px', xl: '52px' },
                  borderRadius: '50%',
                  border: '1.5px solid',
                  borderColor: 'accent',
                  color: 'accent',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'display',
                  fontWeight: 'bold',
                  fontSize: { base: '13px', xl: '14px' },
                  letterSpacing: '0.02em',
                  transform: 'rotate(-8deg)',
                })}
              >
                OK
              </span>
            </a>
          </li>
        ))}
      </ol>
    </section>
  )
}
