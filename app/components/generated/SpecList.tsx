import { css } from '../../../styled-system/css'

export type SpecRow = { label: string; value: string; red?: boolean }

const dtCls = css({
  margin: '0px',
  paddingBlock: '9px',
  paddingRight: '16px',
  borderBottom: '1px solid',
  borderBottomColor: 'border',
  fontFamily: 'display',
  fontSize: '13px',
  letterSpacing: '0.06em',
  textTransform: 'uppercase',
  color: 'textMuted',
})

const ddCls = css({
  margin: '0px',
  paddingBlock: '9px',
  borderBottom: '1px solid',
  borderBottomColor: 'border',
  fontSize: '15px',
  textAlign: 'right',
  fontVariantNumeric: 'tabular-nums',
  color: 'text',
  minWidth: '0px',
})

const ddRedCls = css({
  margin: '0px',
  paddingBlock: '9px',
  borderBottom: '1px solid',
  borderBottomColor: 'border',
  fontSize: '15px',
  textAlign: 'right',
  fontVariantNumeric: 'tabular-nums',
  color: 'accent',
  fontFamily: 'display',
  fontWeight: 'bold',
})

export function SpecList({ rows }: { rows: SpecRow[] }) {
  return (
    <div className={css({ borderTop: '2px solid', borderTopColor: 'borderStrong' })}>
      <dl className={css({ margin: '0px', display: 'grid', gridTemplateColumns: 'auto 1fr' })}>
        {rows.map((r) => (
          <div key={r.label} className={css({ display: 'contents' })}>
            <dt className={dtCls}>{r.label}</dt>
            <dd className={r.red ? ddRedCls : ddCls}>{r.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
