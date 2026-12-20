import { css, cx } from '../../../styled-system/css'

type Tone = 'field' | 'ground'

const RULE = {
  field: css({ borderBottomColor: 'fieldInk' }),
  ground: css({ borderBottomColor: 'borderStrong' }),
}
const TICK = {
  field: css({
    display: 'block',
    width: '1px',
    height: '10px',
    bg: 'fieldInkMuted',
    _odd: { height: '16px' },
  }),
  ground: css({
    display: 'block',
    width: '1px',
    height: '10px',
    bg: 'textFaint',
    _odd: { height: '16px' },
  }),
}
const LABEL = {
  field: css({ color: 'fieldInkMuted' }),
  ground: css({ color: 'textMuted' }),
}
const ON = css({
  display: 'block',
  width: { base: '4px', lg: '5px' },
  height: { base: '30px', lg: '40px' },
  bg: 'accent',
})

type Props = {
  from: number
  to: number
  marks: number[]
  labels: boolean
  tone: Tone
  className: string
}

export function YearScale({ from, to, marks, labels, tone, className }: Props) {
  const years = Array.from({ length: Math.max(1, to - from + 1) }, (_, i) => from + i)
  return (
    <div className={className}>
      <div
        aria-hidden="true"
        className={cx(
          css({
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            height: { base: '30px', lg: '40px' },
            borderBottom: '2px solid',
          }),
          RULE[tone]
        )}
      >
        {years.map((y) => (
          <i key={y} className={marks.includes(y) ? ON : TICK[tone]} />
        ))}
      </div>
      {labels ? (
        <div
          className={cx(
            css({
              display: 'flex',
              justifyContent: 'space-between',
              marginTop: '8px',
              fontSize: '14px',
              fontVariantNumeric: 'tabular-nums',
            }),
            LABEL[tone]
          )}
        >
          <span>{from}</span>
          <span>{to}</span>
        </div>
      ) : null}
    </div>
  )
}
