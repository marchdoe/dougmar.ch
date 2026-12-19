import { css, cx } from '../../../styled-system/css'
import { capClass } from './cap'

export function Spindle({ tone, left, right }: { tone: 'a' | 'b'; left: string; right: string }) {
  const ink = tone === 'a' ? css({ color: 'accentAlt' }) : css({ color: 'textMuted' })
  return (
    <div
      className={css({
        gridRow: '2',
        gridColumn: '1',
        display: 'grid',
        gridTemplateColumns: '1fr auto 1fr',
        alignItems: 'center',
        columnGap: 'var(--midgap)',
      })}
    >
      <span className={cx(capClass, ink, css({ textAlign: 'right' }))}>{left}</span>
      <span
        aria-hidden="true"
        className={css({
          width: 'var(--hole)',
          height: 'var(--hole)',
          borderRadius: 'full',
          bg: 'bg',
        })}
      />
      <span className={cx(capClass, ink, css({ textAlign: 'left' }))}>{right}</span>
    </div>
  )
}
