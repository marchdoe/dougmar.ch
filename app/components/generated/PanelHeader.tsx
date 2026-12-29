import { css } from '../../../styled-system/css'
import { HubMark } from './HubMark'

type Tone = 'sun' | 'ink'

const nibs = css({ stroke: 'text' })

/** One canopy panel: curved seams from the cap, a concave hem, two rib tips. */
function Wedge({ tone }: { tone: Tone }) {
  const fill = css({ fill: tone === 'sun' ? 'accent' : 'field' })
  return (
    <>
      <svg
        className={css({
          display: { base: 'block', md: 'none' },
          position: 'absolute',
          left: '0',
          top: '0',
          width: '100%',
          maxWidth: '480px',
          height: '100%',
        })}
        viewBox="0 0 360 350"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          className={nibs}
          fill="none"
          strokeWidth={5}
          strokeLinecap="round"
          d="M352 250l4 5M7 336l-2 9"
        />
        <path className={fill} d="M48 40Q-6 100 6 340Q190 250 352 250Q330 60 48 40Z" />
      </svg>
      <svg
        className={css({
          display: { base: 'none', md: 'block' },
          position: 'absolute',
          left: '0',
          top: '0',
          width: '100%',
          height: '100%',
        })}
        viewBox="0 0 1440 560"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          className={nibs}
          fill="none"
          strokeWidth={8}
          strokeLinecap="round"
          d="M1400 330l15 5M17 536l-3 16"
        />
        <path className={fill} d="M92 84Q0 190 16 540Q760 390 1400 330Q800 110 92 84Z" />
      </svg>
    </>
  )
}

export function PanelHeader({ tone, title, deck }: { tone: Tone; title: string; deck: string }) {
  return (
    <section
      className={css({
        position: 'relative',
        width: '100%',
        maxWidth: '1600px',
        marginInline: 'auto',
        marginTop: { base: '-48px', md: '-132px' },
        height: { base: '350px', md: '400px', xl: '560px' },
      })}
    >
      <Wedge tone={tone} />
      <a
        href="/"
        aria-label="Doug March, home"
        className={css({
          position: 'absolute',
          left: { base: '16px', md: '32px', xl: '48px' },
          top: { base: '8px', md: '24px', xl: '40px' },
          width: { base: '64px', xl: '88px' },
          height: { base: '64px', xl: '88px' },
          borderRadius: '50%',
        })}
      >
        <HubMark />
      </a>
      <div
        className={css({
          position: 'absolute',
          left: { base: '16px', md: '32px', xl: '48px' },
          top: { base: '148px', md: '168px', xl: '232px' },
          color: tone === 'sun' ? 'text' : 'fieldInk',
        })}
      >
        <h1
          className={css({
            fontFamily: 'display',
            fontWeight: 'bold',
            fontSize: { base: '52px', md: '88px', xl: '128px' },
            lineHeight: '1',
            letterSpacing: '-0.045em',
            whiteSpace: 'nowrap',
            animation: 'settle 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
            animationDelay: '0ms',
          })}
        >
          {title}
        </h1>
        <p
          className={css({
            fontWeight: '600',
            fontSize: { base: '14px', md: '18px', xl: '22px' },
            lineHeight: '1.2',
            marginTop: { base: '8px', xl: '12px' },
            animation: 'settle 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
            animationDelay: '80ms',
          })}
        >
          {deck}
        </p>
      </div>
    </section>
  )
}
