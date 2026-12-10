import { css } from '../../../styled-system/css'
import { AboutIntro } from './AboutIntro'
import { AboutTimeline } from './AboutTimeline'

export function AboutHero() {
  return (
    <section
      className={css({
        display: 'grid',
        gridTemplateColumns: { base: '1fr', lg: 'minmax(0, 1fr) minmax(0, 1.2fr)' },
        alignItems: 'stretch',
        bg: 'bg',
      })}
    >
      <AboutIntro />
      <AboutTimeline />
    </section>
  )
}
