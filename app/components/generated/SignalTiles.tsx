import { css } from '../../../styled-system/css'
import { Reveal } from './Reveal'
import { Tile, tileSub } from './Tile'

const TILES = [
  {
    lab: 'Market · SPY',
    fig: '728.08',
    tall: true,
    caret: true,
    text: 'down 1.50% on the day. The pack chasing in the dark.',
  },
  {
    lab: 'Moon',
    fig: 'New moon',
    tall: false,
    caret: false,
    text: '3.8% lit. The field overhead held nearly empty.',
  },
  {
    lab: 'Leader',
    fig: '−19',
    tall: false,
    caret: false,
    text: 'Scheffler three clear of Young at Albany. Nineteen under, inevitable.',
  },
]

export function SignalTiles() {
  return (
    <Reveal label="Today's signals">
      <div
        className={css({
          display: 'grid',
          gap: '4px',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          marginBottom: '64px',
        })}
      >
        {TILES.map((t) => (
          <Tile key={t.lab} lab={t.lab} fig={t.fig} isTall={t.tall}>
            <p className={tileSub}>
              {t.caret ? <span className={css({ color: 'accentAlt' })}>▼ </span> : null}
              {t.text}
            </p>
          </Tile>
        ))}
      </div>
    </Reveal>
  )
}
