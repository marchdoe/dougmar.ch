import { css } from '../../../styled-system/css'

const row = css({
  display: 'grid',
  gridTemplateColumns: { base: '84px minmax(0, 1fr)', xl: '112px minmax(0, 1fr)' },
  columnGap: '12px',
  alignItems: 'baseline',
  paddingBlock: '10px',
  borderBottomWidth: '1px',
  borderBottomStyle: 'solid',
  borderBottomColor: 'fieldBorder',
})

const label = css({ fontSize: '14px', lineHeight: '1.4', color: 'fieldInkMuted' })

const value = css({
  marginLeft: '0px',
  fontSize: { base: '16px', xl: '18px' },
  lineHeight: '1.4',
  fontWeight: '600',
})

export function FactRows({ rows }: { rows: { label: string; value: string }[] }) {
  return (
    <dl>
      {rows.map((fact) => (
        <div key={fact.label} className={row}>
          <dt className={label}>{fact.label}</dt>
          <dd className={value}>{fact.value}</dd>
        </div>
      ))}
    </dl>
  )
}
