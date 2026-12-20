import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'
import { HeroBelow } from './HeroBelow'
import { ThermoLevel } from './ThermoLevel'
import { ThermoSide } from './ThermoSide'
import { ThermoTube } from './ThermoTube'

export function HomeHero() {
  return (
    <section
      className={css({
        position: 'relative',
        bg: 'bg',
        color: 'text',
        paddingInline: { base: '20px', sm: '40px', lg: '64px' },
        paddingBottom: { base: '48px', sm: '64px', lg: '80px' },
      })}
    >
      <h1
        className={css({
          fontFamily: 'display',
          textStyle: 'hero',
          fontWeight: 'light',
          lineHeight: '0.88',
          letterSpacing: '-0.025em',
          marginTop: { base: '16px', sm: '36px' },
          animation: 'rise 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
          animationDelay: '0ms',
        })}
      >
        Doug March
      </h1>
      <p
        className={css({
          marginTop: { base: '12px', sm: '18px', lg: '48px' },
          fontSize: '14px',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          fontWeight: '600',
          color: 'textMuted',
          animation: 'rise 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
          animationDelay: '80ms',
        })}
      >
        {identity.role}
      </p>
      <div
        className={css({
          display: { base: 'grid', lg: 'none' },
          gridTemplateColumns: { base: '128px 1fr', sm: '160px 1fr' },
          gap: { base: '12px', sm: '24px' },
          marginTop: { base: '20px', sm: '36px' },
        })}
      >
        <ThermoTube />
        <ThermoSide />
      </div>
      <ThermoLevel />
      <HeroBelow />
    </section>
  )
}
