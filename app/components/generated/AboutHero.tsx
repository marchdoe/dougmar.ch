import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'
import { FoldedNav } from './FoldedNav'

export function AboutHero() {
  return (
    <section
      className={css({
        bg: 'surface',
        color: 'text',
        paddingInline: '6vw',
        paddingTop: 'clamp(20px, 3vw, 34px)',
        paddingBottom: 'clamp(24px, 3.4vw, 40px)',
        display: 'flex',
        flexDirection: 'column',
        rowGap: 'clamp(16px, 2vw, 24px)',
      })}
    >
      <FoldedNav />
      <div
        className={css({
          bg: 'bg',
          color: 'text',
          paddingBlock: 'clamp(24px, 4vw, 56px)',
          paddingInline: 'clamp(20px, 4vw, 56px)',
        })}
      >
        {/* accentAlt in dark for contrast; accent clears it in light */}
        <span
          className={css({
            display: 'block',
            fontFamily: 'body',
            fontVariant: 'small-caps',
            textTransform: 'lowercase',
            letterSpacing: 'widest',
            textStyle: 'sm',
            color: { base: 'accentAlt', _light: 'accent' },
            marginBottom: '16px',
            animation: 'rise 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
            animationDelay: '80ms',
          })}
        >
          About {identity.name}
        </span>
        <h1
          className={css({
            fontFamily: 'body',
            fontWeight: 'normal',
            textStyle: 'lg',
            lineHeight: '1.5',
            textAlign: 'left',
            maxWidth: '60ch',
            color: 'text',
            animation: 'rise 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
            animationDelay: '0ms',
          })}
        >
          {identity.statement}
        </h1>
      </div>
    </section>
  )
}
