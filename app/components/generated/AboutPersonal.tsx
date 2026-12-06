import { css } from '../../../styled-system/css'
import { personal } from '../../content/about'
import { Reveal } from './Reveal'
import { SectionLabel } from './SectionLabel'
import { Tile, tileSub } from './Tile'

export function AboutPersonal() {
  return (
    <Reveal label="Personal">
      <SectionLabel>Personal</SectionLabel>
      <div
        className={css({
          display: 'grid',
          gap: '4px',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        })}
      >
        <Tile lab="Holes in one" fig={String(personal.holesInOne)} isTall>
          <p className={tileSub}>Aces on the card, every one witnessed.</p>
        </Tile>
        <Tile lab="Sport" fig={personal.sport}>
          <p className={tileSub}>The game behind the scoreboard on the home page.</p>
        </Tile>
        <Tile lab="Teams" fig="">
          <p className={tileSub}>{personal.teams.join(', ')}</p>
        </Tile>
        <Tile lab="Current focus" fig="">
          <p className={tileSub}>{personal.currentFocus}</p>
        </Tile>
      </div>
    </Reveal>
  )
}
