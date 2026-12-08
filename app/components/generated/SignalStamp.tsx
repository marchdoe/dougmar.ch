import { css, cx } from '../../../styled-system/css'

type Props = { label: string; values: readonly string[]; className?: string }

const stampCls = css({
  borderTopWidth: '1px',
  borderTopStyle: 'solid',
  borderTopColor: 'border',
  paddingTop: '2',
  minWidth: '0',
})

const lblCls = css({
  display: 'block',
  fontFamily: 'body',
  fontWeight: 'bold',
  textTransform: 'uppercase',
  textStyle: '2xs',
  letterSpacing: 'wider',
  color: 'textMuted',
  marginBottom: '1',
})

const valCls = css({
  display: 'block',
  fontFamily: 'body',
  fontWeight: 'bold',
  textStyle: 'sm',
  fontVariantNumeric: 'tabular-nums',
  color: 'text',
})

export function SignalStamp({ label, values, className }: Props) {
  return (
    <div className={cx(stampCls, className)}>
      <span className={lblCls}>{label}</span>
      {values.map((v) => (
        <span key={v} className={valCls}>
          {v}
        </span>
      ))}
    </div>
  )
}
