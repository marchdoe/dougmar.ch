import { css } from '../../../styled-system/css'

type Row = { label: string; value: string }

export function StatPanel({ title, rows }: { title: string; rows: Row[] }) {
  return (
    <div
      className={css({
        minWidth: '0',
        bg: 'surface',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: 'border',
      })}
    >
      <div
        className={css({
          bg: 'accent',
          color: 'accentText',
          fontWeight: 'bold',
          fontSize: 'xs',
          letterSpacing: 'wider',
          textTransform: 'uppercase',
          paddingBlock: '6px',
          paddingInline: '12px',
        })}
      >
        {title}
      </div>
      <dl
        className={css({
          display: 'grid',
          gridTemplateColumns: { base: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))' },
        })}
      >
        {rows
          .filter((r) => r.value)
          .map((r) => (
            <div
              key={r.label}
              className={css({
                minWidth: '0',
                paddingBlock: '12px',
                paddingInline: '16px',
                borderTop: '1px solid',
                borderTopColor: 'border',
              })}
            >
              <dt
                className={css({
                  fontSize: '2xs',
                  fontWeight: 'bold',
                  letterSpacing: 'wider',
                  textTransform: 'uppercase',
                  color: 'textMuted',
                })}
              >
                {r.label}
              </dt>
              <dd
                className={css({
                  fontFamily: 'display',
                  fontStyle: 'italic',
                  fontWeight: 'bold',
                  fontSize: '22px',
                  lineHeight: '1.2',
                  marginTop: '4px',
                  color: 'text',
                })}
              >
                {r.value}
              </dd>
            </div>
          ))}
      </dl>
    </div>
  )
}
