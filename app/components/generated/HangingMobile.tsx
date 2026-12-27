import { css } from '../../../styled-system/css'
import { HeroType } from './HeroType'
import { LeafList } from './LeafList'
import { FigureDesktop, FigurePhone, FigureTablet } from './MobileFigures'
import { Scores } from './Scores'

// Every coordinate on the stage is a multiple of --u, one unit of the drawing.
export function HangingMobile() {
  return (
    <section
      data-hung-head=""
      className={css({
        position: 'relative',
        width: '100%',
        maxWidth: '1600px',
        marginInline: 'auto',
        containerType: 'inline-size',
        bg: 'bg',
        height: {
          base: 'calc(100vw * 1424 / 360)',
          sm: 'calc(100vw * 1846 / 800)',
          xl: 'calc(min(100vw, 1600px) * 1700 / 1440)',
        },
        '--u': {
          base: 'calc(100cqw / 360)',
          sm: 'calc(100cqw / 800)',
          xl: 'calc(100cqw / 1440)',
        },
      })}
    >
      <FigurePhone />
      <FigureTablet />
      <FigureDesktop />
      <HeroType />
      <Scores />
      <LeafList />
    </section>
  )
}
