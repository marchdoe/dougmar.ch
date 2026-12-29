import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'
import { CanopyTall } from './CanopyTall'
import { CanopyWide } from './CanopyWide'
import { HubMark } from './HubMark'
import { ProjectPanels } from './ProjectPanels'
import { WeatherCorner } from './WeatherCorner'

function FrontPanelName() {
  return (
    <div
      className={css({
        position: 'absolute',
        left: { base: '48%', md: '52.2%' },
        top: { base: '77.4%', md: '67.2%' },
        transform: 'translate(-50%, -50%)',
        width: 'max-content',
        textAlign: 'center',
      })}
    >
      <h1
        className={css({
          fontFamily: 'display',
          fontWeight: 'bold',
          fontSize: { base: '64px', md: 'max(64px, 8.889cqw)' },
          lineHeight: '0.9',
          letterSpacing: '-0.045em',
          animation: 'settle 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
          animationDelay: '0ms',
        })}
      >
        <span
          className={css({
            display: 'block',
            position: 'relative',
            left: { base: '-0.09em', md: '-0.13em' },
          })}
        >
          Doug{' '}
        </span>
        <span
          className={css({
            display: 'block',
            position: 'relative',
            left: { base: '0.1em', md: '0.09em' },
          })}
        >
          March
        </span>
      </h1>
      <p
        className={css({
          fontWeight: '600',
          fontSize: { base: '14px', md: '15px', xl: '20px' },
          lineHeight: '1.2',
          marginTop: { base: '11px', xl: '14px' },
          animation: 'settle 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
          animationDelay: '80ms',
        })}
      >
        {identity.role}
      </p>
    </div>
  )
}

export function UmbrellaHero() {
  return (
    <section
      className={css({
        position: 'relative',
        zIndex: 1,
        containerType: 'inline-size',
        width: '100%',
        maxWidth: '1600px',
        marginInline: 'auto',
        marginTop: { base: '-48px', md: '-132px' },
      })}
    >
      <WeatherCorner />
      {/* On a phone the canopy tucks up under the weather row, so the whole
          umbrella, rib tips included, ends inside a 640px first fold. */}
      <div
        className={css({
          position: 'relative',
          width: '100%',
          maxWidth: { base: '520px', md: 'none' },
          aspectRatio: { base: '360 / 570', md: 'auto' },
          height: { base: 'auto', md: '700px', xl: '850px' },
          marginInline: 'auto',
          marginTop: { base: '-32px', md: '0' },
        })}
      >
        <CanopyTall
          className={css({
            display: { base: 'block', md: 'none' },
            position: 'absolute',
            inset: '0',
            width: '100%',
            height: '100%',
            overflow: 'visible',
          })}
        />
        <CanopyWide
          className={css({
            display: { base: 'none', md: 'block' },
            position: 'absolute',
            inset: '0',
            width: '100%',
            height: '100%',
            overflow: 'visible',
          })}
        />
        <div
          className={css({
            position: 'absolute',
            left: { base: '46.11%', md: '45.83%' },
            top: { base: '38.31%', md: '30.12%' },
            width: { base: '64px', xl: '88px' },
            height: { base: '64px', xl: '88px' },
            transform: 'translate(-50%, -50%)',
          })}
        >
          <HubMark />
        </div>
        <FrontPanelName />
        <ProjectPanels />
      </div>
    </section>
  )
}
