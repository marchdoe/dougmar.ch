import { css } from '../../../styled-system/css'

export function SignalRow({ k, v, note }: { k: string; v: string; note?: string }) {
  return (
    <div className={css({ display: 'flex', flexDirection: 'column', gap: '3px' })}>
      <span
        className={css({
          color: 'fieldInkMuted',
          textStyle: 'xs',
          letterSpacing: 'wide',
          fontVariantCaps: 'all-small-caps',
          textTransform: 'lowercase',
        })}
      >
        {k}
      </span>
      <span
        className={css({
          color: 'fieldInk',
          textStyle: 'base',
          lineHeight: 'snug',
          maxWidth: '60ch',
        })}
      >
        {v}
        {note ? (
          <em className={css({ fontStyle: 'normal', color: 'fieldInkMuted' })}>{` ${note}`}</em>
        ) : null}
      </span>
    </div>
  )
}
