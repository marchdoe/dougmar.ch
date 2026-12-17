import { css } from '../../../styled-system/css'

export function SectionHead({ id, title, note }: { id: string; title: string; note: string }) {
  return (
    <div
      className={css({
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'baseline',
        justifyContent: 'space-between',
        columnGap: '12px',
        rowGap: '4px',
        borderBottom: '2px solid',
        borderBottomColor: 'borderStrong',
        paddingBottom: '10px',
        marginBottom: '24px',
      })}
    >
      <h2
        id={id}
        className={css({
          fontFamily: 'display',
          fontStyle: 'italic',
          fontWeight: 'bold',
          fontSize: { base: '26px', md: '32px' },
          lineHeight: '1',
          textTransform: 'uppercase',
          letterSpacing: '-0.01em',
          color: 'text',
        })}
      >
        {title}
      </h2>
      <span
        className={css({
          fontSize: 'xs',
          fontWeight: 'bold',
          letterSpacing: 'wider',
          textTransform: 'uppercase',
          color: 'textMuted',
          whiteSpace: 'nowrap',
        })}
      >
        {note}
      </span>
    </div>
  )
}
