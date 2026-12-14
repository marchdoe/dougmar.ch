import { css } from '../../../styled-system/css'
import type { projects } from '../../content/projects'
import { Cell, CellGrid, TagGrid } from './Cells'
import { Lab, Padded, StockSection } from './Stock'

type P = (typeof projects)[number]
type Client = NonNullable<P['clients']>[number]

// Content prose may carry a spaced dash; it is set as a comma on the page.
function text(p: P, key: string): string {
  const v: unknown = (p as unknown as Record<string, unknown>)[key]
  return typeof v === 'string' ? v.replace(/\s*\u2014\s*|\s+\u2013\s+/g, ', ') : ''
}

const part = css({
  display: 'grid',
  gridTemplateColumns: { base: 'minmax(0, 1fr)', md: 'minmax(0, 1fr) minmax(0, 1.4fr)' },
  columnGap: '6',
  rowGap: '0',
  alignItems: 'start',
  marginTop: '5',
  paddingTop: '5',
  borderTop: '1px solid',
  borderTopColor: 'border',
})
const label = css({
  marginBottom: '3',
  fontSize: '2xs',
  fontWeight: 'bold',
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  color: 'textFaint',
})
const head = css({
  marginBottom: '3',
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: { base: '28px', md: '32px' },
  lineHeight: '1.1',
  color: 'text',
})
const body = css({
  margin: '0',
  fontSize: { base: '17px', xl: '18px' },
  lineHeight: '1.55',
  color: 'text',
  maxWidth: '46ch',
})

export function CaseMeta({ project }: { project: P }) {
  const items = [
    { label: 'Role', value: text(project, 'role') },
    { label: 'Timeline', value: text(project, 'timeline') },
    { label: 'Status', value: text(project, 'status') },
    { label: 'Type', value: project.type },
    { label: 'Year', value: String(project.year) },
  ].filter((i) => i.value !== '')
  return (
    <div
      className={css({
        paddingBlock: '4',
        paddingInline: { base: '12px', sm: '18px', xl: '22px' },
      })}
    >
      <CellGrid layout="wide">
        {items.map((i) => (
          <Cell key={i.label} label={i.label} tone="plain" size="name">
            {i.value}
          </Cell>
        ))}
      </CellGrid>
    </div>
  )
}

export function Narrative({ project }: { project: P }) {
  const parts = [
    { label: 'Problem', head: 'Where it started', value: text(project, 'problem') },
    { label: 'Approach', head: 'How the work went', value: text(project, 'approach') },
    { label: 'Outcome', head: 'What shipped', value: text(project, 'outcome') },
  ].filter((p) => p.value !== '')
  return (
    <div
      className={css({
        paddingBottom: '6',
        paddingInline: { base: '12px', sm: '18px', xl: '22px' },
      })}
    >
      {parts.map((p) => (
        <section key={p.label} className={part}>
          <div>
            <div className={label}>{p.label}</div>
            <h2 className={head}>{p.head}</h2>
          </div>
          <p className={body}>{p.value}</p>
        </section>
      ))}
    </div>
  )
}

export function StackCells({ stack }: { stack: string[] }) {
  if (stack.length === 0) return null
  return (
    <StockSection title="Stack">
      <Padded>
        <TagGrid items={stack} />
      </Padded>
    </StockSection>
  )
}

const clientCell = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: '88px',
  padding: '4',
  borderRight: '1px solid',
  borderRightColor: 'border',
  borderBottom: '1px solid',
  borderBottomColor: 'border',
})
const logo = css({
  display: 'block',
  maxWidth: '100%',
  maxHeight: '40px',
  width: 'auto',
  height: 'auto',
})
const clientName = css({
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: '18px',
  lineHeight: '1.2',
  textAlign: 'center',
})
const clientGrid = css({
  display: 'grid',
  gridTemplateColumns: {
    base: 'repeat(2, minmax(0, 1fr))',
    sm: 'repeat(3, minmax(0, 1fr))',
    md: 'repeat(4, minmax(0, 1fr))',
  },
  borderTop: '1px solid',
  borderTopColor: 'border',
  borderLeft: '1px solid',
  borderLeftColor: 'border',
})

function ClientCell({ client }: { client: Client }) {
  return (
    <div className={clientCell}>
      {client.logo ? (
        <img src={client.logo} alt={client.name} loading="lazy" className={logo} />
      ) : (
        <span className={clientName}>{client.name}</span>
      )}
    </div>
  )
}

export function ClientCells({ clients }: { clients: Client[] }) {
  if (clients.length === 0) return null
  return (
    <StockSection title="Clients">
      <Padded>
        <div className={clientGrid}>
          {clients.map((c) => (
            <ClientCell key={c.name} client={c} />
          ))}
        </div>
      </Padded>
    </StockSection>
  )
}

const linkRow = css({ display: 'flex', flexWrap: 'wrap', rowGap: '1', columnGap: '28px' })
const link = css({
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: '44px',
  fontWeight: 'bold',
  fontSize: '15px',
  color: 'accent',
  textDecoration: 'underline',
  textUnderlineOffset: '4px',
  textDecorationThickness: '2px',
})

export function CaseLinks({ project }: { project: P }) {
  const links = [
    { label: 'Live site ↗', url: project.liveUrl },
    { label: 'Source ↗', url: project.githubUrl },
    { label: 'Project link ↗', url: project.externalUrl },
  ].filter((l): l is { label: string; url: string } => typeof l.url === 'string')
  if (links.length === 0) return null
  return (
    <StockSection title="Links">
      <Padded>
        <Lab>Outbound</Lab>
        <div className={linkRow}>
          {links.map((l) => (
            <a key={l.label} href={l.url} className={link}>
              {l.label}
            </a>
          ))}
        </div>
      </Padded>
    </StockSection>
  )
}
