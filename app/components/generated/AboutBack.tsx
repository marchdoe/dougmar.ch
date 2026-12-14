import { personal } from '../../content/about'
import { capabilities, education, timeline } from '../../content/timeline'
import { Cell, CellGrid, TagGrid } from './Cells'
import { Padded, StockCard, StockSection, Strip } from './Stock'
import { TimelineTable } from './TimelineTable'

function Education() {
  const rows = [
    { label: 'School', value: education.school },
    { label: 'Degree', value: education.degree },
    { label: 'Concentration', value: education.concentration },
    { label: 'Years', value: education.years },
  ].filter((r) => r.value !== '')
  return (
    <StockSection title="Education">
      <Padded>
        <CellGrid layout="wide">
          {rows.map((r) => (
            <Cell key={r.label} label={r.label} tone="plain" size="name">
              {r.value}
            </Cell>
          ))}
        </CellGrid>
      </Padded>
    </StockSection>
  )
}

function Vitals() {
  return (
    <StockSection title="Vitals">
      <Padded>
        <CellGrid layout="wide">
          <Cell label="Holes in one" tone="plain" size="figure">
            {personal.holesInOne}
          </Cell>
          <Cell label="Sport" tone="plain" size="name">
            {personal.sport}
          </Cell>
          <Cell label="Teams" tone="plain" size="name">
            {personal.teams.join(', ')}
          </Cell>
          <Cell label="Current focus" tone="full" size="prose">
            {personal.currentFocus}
          </Cell>
        </CellGrid>
      </Padded>
    </StockSection>
  )
}

export function AboutBack() {
  return (
    <StockCard>
      <Strip left="Career record" right={`${timeline.length} seasons`} />
      <StockSection title="Career">
        <TimelineTable />
      </StockSection>
      <StockSection title="Capabilities">
        <Padded>
          <TagGrid items={capabilities} />
        </Padded>
      </StockSection>
      <Education />
      <Vitals />
    </StockCard>
  )
}
