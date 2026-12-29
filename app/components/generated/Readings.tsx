import { css } from '../../../styled-system/css'

/** Label left, value right, a hairline over each row. Empty values drop out. */
export function Readings({ rows }: { rows: { label: string; value: string | undefined }[] }) {
  return (
    <dl>
      {rows
        .filter((row) => row.value)
        .map((row) => (
          <div
            key={row.label}
            className={css({
              display: 'flex',
              justifyContent: 'space-between',
              gap: '12px',
              paddingBlock: { base: '9px', xl: '12px' },
              borderTop: '1px solid',
              borderTopColor: 'border',
              fontSize: { base: '14px', xl: '16px' },
            })}
          >
            <dt className={css({ color: 'textMuted', flex: 'none' })}>{row.label}</dt>
            <dd
              className={css({
                margin: '0',
                fontWeight: '600',
                textAlign: 'right',
                minWidth: '0',
              })}
            >
              {row.value}
            </dd>
          </div>
        ))}
    </dl>
  )
}
