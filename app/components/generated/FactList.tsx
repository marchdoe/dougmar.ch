import { css } from '../../../styled-system/css'
import { Head } from './Head'

type Fact = { label: string; value?: string }

const list = css({
  margin: '0',
  borderTop: '3px solid',
  borderTopColor: 'borderStrong',
})

const row = css({
  display: 'grid',
  gridTemplateColumns: { base: '96px minmax(0, 1fr)', sm: '132px minmax(0, 1fr)' },
  alignItems: 'baseline',
  columnGap: '16px',
  paddingBlock: '12px',
  borderBottom: '1px solid',
  borderBottomColor: 'border',
})

const label = css({ fontSize: '15px', fontWeight: '500', color: 'textMuted' })
const value = css({ margin: '0', fontSize: '17px', lineHeight: '1.5', maxWidth: '50ch' })

export function FactList({ title, facts }: { title: string; facts: Fact[] }) {
  const filled = facts.filter((fact) => fact.value)
  if (filled.length === 0) return null
  return (
    <section>
      <Head>{title}</Head>
      <dl className={list}>
        {filled.map((fact) => (
          <div key={fact.label} className={row}>
            <dt className={label}>{fact.label}</dt>
            <dd className={value}>{fact.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
