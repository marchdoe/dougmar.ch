import { css } from '../../../styled-system/css'

const faint = css({
  color: 'fieldInkMuted',
  fontSize: '12.5px',
  letterSpacing: '0.02em',
})

export function DayMeta() {
  return (
    <div
      className={css({
        marginTop: '30px',
        display: 'flex',
        flexDirection: 'column',
        gap: '14px',
        xl: { marginTop: 'auto', paddingTop: '40px' },
      })}
    >
      <div className={css({ color: 'fieldInkMuted', fontSize: '13px', lineHeight: '1.5' })}>
        <strong
          className={css({
            display: 'block',
            color: 'fieldInk',
            fontWeight: 'bold',
            letterSpacing: '0.01em',
          })}
        >
          Aldie, VA · overcast · 50°F
        </strong>
        new moon · 1% lit · 9h 19m of daylight
      </div>
      <div className={faint}>PGA Tour Q-School · scheduled</div>
      <div className={faint}>Detroit · off season, all four</div>
    </div>
  )
}
