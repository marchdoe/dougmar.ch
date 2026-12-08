import { css } from '../../../styled-system/css'
import { AboutAside } from './AboutAside'
import { AboutTimeline } from './AboutTimeline'

export function AboutBody() {
  return (
    <section
      className={css({
        bg: 'surface',
        borderTopWidth: '2px',
        borderTopStyle: 'solid',
        borderTopColor: 'borderStrong',
        paddingBlock: { base: '6', md: '8' },
        paddingInline: { base: '4', md: '6', xl: '8' },
        display: 'grid',
        gridTemplateColumns: { base: '1fr', lg: 'minmax(0, 2fr) minmax(0, 1fr)' },
        gap: { base: '7', lg: '8' },
        '@supports (animation-timeline: view())': {
          animationName: 'rise',
          animationTimeline: 'view()',
          animationRange: 'entry 0% entry 40%',
          animationFillMode: 'both',
        },
      })}
    >
      <AboutTimeline />
      <AboutAside />
    </section>
  )
}
