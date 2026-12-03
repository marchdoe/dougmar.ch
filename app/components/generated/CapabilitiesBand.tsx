import { css } from '../../../styled-system/css'
import { capabilities } from '../../content/timeline'
import { ZoneHead } from './ZoneHead'

export function CapabilitiesBand() {
  return (
    <section
      className={css({
        bg: 'bg',
        borderTopWidth: '1px',
        borderTopStyle: 'solid',
        borderTopColor: 'borderStrong',
        paddingBlock: 'clamp(36px, 6vh, 72px)',
        paddingInline: 'clamp(24px, 6vw, 112px)',
        '@supports (animation-timeline: view())': {
          animationName: 'rise',
          animationTimeline: 'view()',
          animationRange: 'entry 0% entry 40%',
          animationFillMode: 'both',
        },
      })}
    >
      <ZoneHead label="Capabilities" count={`${capabilities.length} in hand`} />
      <ul
        className={css({
          listStyle: 'none',
          margin: '0',
          padding: '0',
          display: 'flex',
          flexWrap: 'wrap',
          columnGap: '5',
          rowGap: '2',
          paddingTop: '3',
        })}
      >
        {capabilities.map((c) => (
          <li
            key={c}
            className={css({
              textStyle: 'base',
              fontVariant: 'small-caps',
              letterSpacing: 'wide',
              textTransform: 'lowercase',
              color: 'textMuted',
            })}
          >
            {c}
          </li>
        ))}
      </ul>
    </section>
  )
}
