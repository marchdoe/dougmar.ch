import { css } from '../../../styled-system/css'

const rl = css({
  fontFamily: 'display',
  fontSize: '13px',
  lineHeight: '1.3',
  letterSpacing: '0.04em',
  color: 'accent',
})

export function ScoreNote() {
  return (
    <aside
      aria-label="Last night"
      className={css({
        order: { base: 2, md: 1 },
        border: '2px solid',
        borderColor: 'accent',
        color: 'accent',
        paddingTop: { base: '12px', md: '14px' },
        paddingInline: '16px',
        paddingBottom: { base: '12px', md: '16px' },
        transform: 'rotate(-1.6deg)',
        marginTop: { base: '20px', md: '-129px', xl: '-137px' },
        marginInline: { base: '6px', md: '0px' },
        alignSelf: { md: 'flex-end' },
        width: { md: 'calc(50% - 20px)', xl: 'calc((100% - 264px) / 3 + 72px)' },
      })}
    >
      <div className={css({ display: 'flex', justifyContent: 'space-between', gap: '12px' })}>
        <span className={rl}>Pistons, final</span>
        <span className={rl}>Wed 23 Dec</span>
      </div>
      <div
        className={css({
          fontFamily: 'display',
          fontWeight: 'bold',
          fontSize: 'clamp(52px, 6.4vw, 92px)',
          lineHeight: '1',
          letterSpacing: '-0.05em',
          marginTop: '8px',
          marginBottom: '6px',
          whiteSpace: 'nowrap',
        })}
      >
        102–129
      </div>
      <div
        className={css({
          display: 'flex',
          justifyContent: 'space-between',
          fontFamily: 'display',
          fontSize: '14px',
        })}
      >
        <span>Detroit</span>
        <span>Opponent</span>
      </div>
      <div
        className={css({
          marginTop: '10px',
          paddingTop: '8px',
          borderTop: '1.5px solid',
          borderTopColor: 'accent',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'baseline',
        })}
      >
        <span className={rl}>Lost by 27</span>
        <span
          className={css({
            fontFamily: 'display',
            fontWeight: 'bold',
            fontSize: '26px',
            lineHeight: '1',
          })}
        >
          L
        </span>
      </div>
    </aside>
  )
}
