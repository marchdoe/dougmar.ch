import { css } from '../../../styled-system/css'
import { Plate } from './Plate'

export function ClosingPlate() {
  return (
    <section
      className={css({
        bg: 'bg',
        paddingTop: 'clamp(48px, 9vh, 112px)',
        paddingBottom: 'clamp(40px, 7vh, 80px)',
        paddingInline: 'clamp(24px, 6vw, 112px)',
        '@supports (animation-timeline: view())': {
          animationName: 'rise',
          animationTimeline: 'view()',
          animationRange: 'entry 0% entry 40%',
          animationFillMode: 'both',
        },
      })}
    >
      <Plate label="Specimen No. 02" attribution="on his own method">
        <h2
          className={css({
            fontFamily: 'display',
            fontStyle: 'italic',
            fontWeight: 'normal',
            fontSize: 'clamp(36px, 8vw, 96px)',
            lineHeight: '1.02',
            letterSpacing: '-0.01em',
            textAlign: 'center',
            textWrap: 'balance',
            color: 'text',
            maxWidth: { xl: '16ch' },
            marginInline: 'auto',
          })}
        >
          I am always making them.
        </h2>
      </Plate>
    </section>
  )
}
