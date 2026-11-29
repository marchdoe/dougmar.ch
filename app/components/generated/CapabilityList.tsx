import { css } from '../../../styled-system/css'
import { capabilities } from '../../content/timeline'

export function CapabilityList() {
  return (
    <section
      className={css({
        bg: 'bg',
        paddingTop: { base: '56px', lg: '96px' },
        paddingBottom: { base: '32px', lg: '48px' },
        paddingInline: { base: '28px', lg: '6vw' },
        '@supports (animation-timeline: view())': {
          animationName: 'rise',
          animationTimeline: 'view()',
          animationRange: 'entry 0% entry 40%',
          animationFillMode: 'both',
        },
      })}
    >
      <h2
        className={css({
          fontSize: '13px',
          letterSpacing: 'widest',
          textTransform: 'uppercase',
          color: 'textFaint',
          fontWeight: 'bold',
          marginBottom: '20px',
        })}
      >
        Capabilities
      </h2>
      <ul
        className={css({
          listStyle: 'none',
          padding: '0',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
          columnGap: '28px',
          rowGap: '0',
          borderTopWidth: '1px',
          borderTopStyle: 'solid',
          borderTopColor: 'borderStrong',
        })}
      >
        {capabilities.map((capability) => (
          <li
            key={capability}
            className={css({
              display: 'flex',
              alignItems: 'baseline',
              gap: '10px',
              fontSize: '15px',
              lineHeight: '1.4',
              color: 'text',
              paddingBlock: '12px',
              borderBottomWidth: '1px',
              borderBottomStyle: 'solid',
              borderBottomColor: 'border',
            })}
          >
            <span
              aria-hidden="true"
              className={css({ flexShrink: '0', width: '8px', height: '8px', bg: 'accent' })}
            />
            {capability}
          </li>
        ))}
      </ul>
    </section>
  )
}
