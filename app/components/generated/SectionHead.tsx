import { css } from '../../../styled-system/css'

export function SectionHead({ id, title, note }: { id: string; title: string; note?: string }) {
  return (
    <div
      className={css({
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'baseline',
        gap: '16px',
        borderBottom: '2px solid',
        borderBottomColor: 'borderStrong',
        paddingBottom: '8px',
      })}
    >
      <h2
        id={id}
        className={css({
          margin: '0px',
          fontFamily: 'display',
          fontSize: { base: '28px', xl: '36px' },
          lineHeight: '1.1',
          fontWeight: 'bold',
          letterSpacing: '-0.02em',
        })}
      >
        {title}
      </h2>
      {note ? (
        <span
          className={css({
            fontFamily: 'display',
            fontSize: '13px',
            lineHeight: '1.35',
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            color: 'textMuted',
            textAlign: 'right',
          })}
        >
          {note}
        </span>
      ) : null}
    </div>
  )
}
