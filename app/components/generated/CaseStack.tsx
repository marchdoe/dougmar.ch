import { css } from '../../../styled-system/css'

export function CaseStack({ stack = [] }: { stack?: string[] }) {
  if (stack.length === 0) return null
  return (
    <div className={css({ paddingTop: '40px' })}>
      <div
        className={css({
          fontSize: '13px',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          fontWeight: '600',
          color: 'fieldInkMuted',
          marginBottom: '12px',
        })}
      >
        Stack
      </div>
      <ul
        className={css({
          display: 'flex',
          flexWrap: 'wrap',
          columnGap: '24px',
          rowGap: '8px',
          borderTop: '1px solid',
          borderTopColor: 'fieldBorder',
          paddingTop: '14px',
        })}
      >
        {stack.map((s) => (
          <li key={s} className={css({ fontSize: '16px', lineHeight: '1.4' })}>
            {s}
          </li>
        ))}
      </ul>
    </div>
  )
}
