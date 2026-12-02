import { css } from '../../../styled-system/css'

type Props = { label: string; value: string; num?: boolean; up?: boolean }

export function SignalRow({ label, value, num, up }: Props) {
  return (
    <div
      className={css({
        display: 'flex',
        alignItems: 'baseline',
        justifyContent: 'space-between',
        gap: '4',
        paddingBlock: '4',
        borderTopWidth: '1px',
        borderTopStyle: 'solid',
        borderTopColor: 'borderStrong',
      })}
    >
      <span
        className={css({
          textStyle: 'sm',
          letterSpacing: 'wide',
          textTransform: 'uppercase',
          color: 'textMuted',
          flex: '1 1 auto',
        })}
      >
        {label}
      </span>
      <span
        className={css({
          textStyle: 'md',
          textAlign: 'right',
          fontFamily: num ? 'display' : 'body',
          letterSpacing: num ? '0.02em' : 'normal',
          color: up ? 'accentAlt' : 'text',
        })}
      >
        {value}
      </span>
    </div>
  )
}
