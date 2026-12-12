import { css } from '../../../styled-system/css'
import { cell, label, value } from './styles'

type Item = { label: string; value: string }

const group = css({
  gridColumn: '1 / -1',
  display: 'flex',
  flexWrap: 'wrap',
  gap: '1px',
  bg: 'borderStrong',
  minWidth: '0px',
})

const item = css({
  flexGrow: 1,
  flexBasis: { base: '40%', md: '30%' },
  minHeight: '96px',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
})

const size = css({ fontSize: { base: 'base', md: 'lg' }, lineHeight: '1.15' })

export function CellGroup({ items }: { items: Item[] }) {
  return (
    <div className={group}>
      {items
        .filter((i) => i.value)
        .map((i) => (
          <div key={i.label} className={`${cell} ${item}`}>
            <span className={label}>{i.label}</span>
            <div className={`${value} ${size}`}>{i.value}</div>
          </div>
        ))}
    </div>
  )
}
