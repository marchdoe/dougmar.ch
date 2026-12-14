import { css } from '../../../styled-system/css'
import { projects } from '../../content/projects'
import { Cell, CellGrid } from './Cells'
import { ProjectStats } from './ProjectStats'
import { Lab, StockCard, Strip } from './Stock'

const final = css({
  paddingTop: { base: '16px', xl: '20px' },
  paddingBottom: { base: '18px', xl: '20px' },
  paddingInline: { base: '12px', sm: '18px', xl: '22px' },
  borderBottom: '2px solid',
  borderBottomColor: 'borderStrong',
})

const score = css({ display: 'flex', alignItems: 'baseline', gap: '10px', whiteSpace: 'nowrap' })

const team = css({
  fontFamily: 'display',
  fontStyle: 'italic',
  fontWeight: 'bold',
  fontSize: { base: '22px', sm: '26px' },
  textTransform: 'uppercase',
})

const num = css({
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: { base: '46px', sm: '76px', xl: '88px' },
  lineHeight: '0.95',
  color: 'accent',
  fontVariantNumeric: 'tabular-nums',
  letterSpacing: '-0.02em',
})

const win = css({
  alignSelf: 'center',
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: '18px',
  bg: 'accent',
  color: 'accentText',
  paddingTop: '4px',
  paddingInline: '9px',
  paddingBottom: '3px',
  lineHeight: '1.1',
})

const also = css({ marginTop: '10px', marginBottom: '0', fontSize: '14px', color: 'textMuted' })
const alsoTeam = css({ fontWeight: 'bold', color: 'text' })

const totals = css({
  paddingTop: { base: '12px', xl: '16px' },
  paddingBottom: { base: '14px', xl: '18px' },
  paddingInline: { base: '12px', sm: '18px', xl: '22px' },
})

const fine = css({
  marginTop: 'auto',
  paddingTop: '10px',
  paddingBottom: '12px',
  paddingInline: { base: '12px', sm: '18px', xl: '22px' },
  fontSize: '2xs',
  color: 'textFaint',
  borderTop: '1px solid',
  borderTopColor: 'border',
  lineHeight: '1.45',
})

function Final() {
  return (
    <section className={final}>
      <Lab>Sun 13 Dec, final</Lab>
      <div className={score}>
        <span className={team}>Lions</span>
        <span className={num}>31–24</span>
        <span className={win}>W</span>
      </div>
      <p className={also}>
        <b className={alsoTeam}>Pistons</b> 108–122, L
      </p>
    </section>
  )
}

function Totals() {
  const types = Array.from(new Set(projects.map((p) => p.type)))
  const years = projects.map((p) => p.year)
  const range = `${Math.min(...years)}\u2013${Math.max(...years)}`
  return (
    <section className={totals}>
      <Lab>Totals, {range}</Lab>
      <CellGrid layout="totals">
        {types.map((t) => (
          <Cell key={t} label={t} tone="plain" size="figure">
            {projects.filter((p) => p.type === t).length}
          </Cell>
        ))}
        <Cell label="Projects" tone="total" size="figure">
          {projects.length}
        </Cell>
      </CellGrid>
    </section>
  )
}

export function CardBack() {
  const names = Array.from(new Set(projects.flatMap((p) => (p.clients ?? []).map((c) => c.name))))
  return (
    <StockCard>
      <Strip left="Mon 14 Dec 2026" right="Aldie 49°F Mist" />
      <Final />
      <ProjectStats />
      <Totals />
      <div className={fine}>Clients: {names.join(', ')}</div>
    </StockCard>
  )
}
