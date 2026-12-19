import { css, cx } from '../../../styled-system/css'
import { capClass } from './cap'

export function Score({ tone, label, value }: { tone: 'a' | 'b'; label: string; value: string }) {
  const ink = tone === 'a' ? css({ color: 'accentAlt' }) : css({ color: 'textMuted' })
  return (
    <div
      className={css({
        marginTop: 'var(--scoremt)',
        fontFamily: 'display',
        fontWeight: '700',
        fontSize: 'var(--score)',
        lineHeight: '1',
        letterSpacing: '-0.01em',
      })}
    >
      <small className={cx(capClass, ink, css({ marginRight: '6px', verticalAlign: '3px' }))}>
        {label}
      </small>
      {value}
    </div>
  )
}
