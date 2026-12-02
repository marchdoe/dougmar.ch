import { css } from '../../../styled-system/css'
import type { MetaItem } from './fields'

export function MetaList({ items }: { items: MetaItem[] }) {
  return (
    <dl
      className={css({
        display: 'flex',
        flexWrap: 'wrap',
        columnGap: '6',
        rowGap: '4',
        margin: '0',
      })}
    >
      {items.map((item) => (
        <div
          key={item.label}
          className={css({ display: 'flex', flexDirection: 'column', gap: '1' })}
        >
          <dt
            className={css({
              textStyle: '2xs',
              letterSpacing: 'wider',
              textTransform: 'uppercase',
              color: 'textFaint',
            })}
          >
            {item.label}
          </dt>
          <dd className={css({ margin: '0', textStyle: 'base', color: 'text' })}>{item.value}</dd>
        </div>
      ))}
    </dl>
  )
}
