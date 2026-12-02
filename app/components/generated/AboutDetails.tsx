import { css, cx } from '../../../styled-system/css'
import { CapabilitiesBlock } from './CapabilitiesBlock'
import { PersonalRail } from './PersonalRail'
import { reveal } from './reveal'

export function AboutDetails() {
  return (
    <section
      className={cx(
        reveal,
        css({
          bg: 'bgAlt',
          paddingBlock: 'clamp(56px, 9vw, 120px)',
          paddingInline: 'clamp(24px, 6vw, 112px)',
          borderTopWidth: '1px',
          borderTopStyle: 'solid',
          borderTopColor: 'border',
          display: 'grid',
          gridTemplateColumns: { base: '1fr', lg: '1.2fr 1fr' },
          gap: 'clamp(32px, 4vw, 64px)',
          alignItems: 'start',
        })
      )}
    >
      <CapabilitiesBlock />
      <PersonalRail />
    </section>
  )
}
