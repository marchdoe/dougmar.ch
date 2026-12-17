import type { CSSProperties } from 'react'
import { css } from '../../../styled-system/css'

export function Track({ ticks }: { ticks: { key: string; x: string }[] }) {
  return (
    <div aria-hidden="true" className={css({ position: 'relative', height: '6px', bg: 'border' })}>
      <span className={css({ position: 'absolute', inset: '0', bg: 'accent' })} />
      {ticks.map((t) => (
        <span
          key={t.key}
          style={{ '--x': t.x } as CSSProperties}
          className={css({
            position: 'absolute',
            top: '-4px',
            left: 'var(--x)',
            width: '3px',
            height: '14px',
            bg: 'surface',
          })}
        />
      ))}
      <span
        className={css({
          position: 'absolute',
          right: '-8px',
          top: '-7px',
          width: '20px',
          height: '20px',
          borderRadius: 'full',
          bg: 'accent',
          borderWidth: '3px',
          borderStyle: 'solid',
          borderColor: 'surface',
        })}
      />
    </div>
  )
}
