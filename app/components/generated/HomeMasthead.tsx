import { css } from '../../../styled-system/css'
import { FoldedNav } from './FoldedNav'

export function HomeMasthead() {
  return (
    <section
      className={css({
        bg: 'surface',
        color: 'text',
        paddingInline: '6vw',
        paddingTop: { base: '12px', md: 'clamp(20px, 3vw, 34px)' },
        paddingBottom: { base: '16px', md: 'clamp(24px, 3.4vw, 40px)' },
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        rowGap: { base: '8px', md: 'clamp(12px, 2vw, 20px)' },
      })}
    >
      {/* accent fails 4.5:1 on dark surface; accentAlt is the contrast-safe saffron there */}
      <span
        className={css({
          fontFamily: 'body',
          fontVariant: 'small-caps',
          textTransform: 'lowercase',
          letterSpacing: 'widest',
          textStyle: 'sm',
          color: { base: 'accentAlt', _light: 'accent' },
          animation: 'rise 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
          animationDelay: '80ms',
        })}
      >
        Design &amp; engineering · 2008–2026
      </span>
      <h1
        className={css({
          fontFamily: 'display',
          fontStyle: 'italic',
          fontWeight: 'light',
          textTransform: 'uppercase',
          textStyle: { base: 'xl', md: '2xl' },
          lineHeight: '1.16',
          textAlign: 'center',
          maxWidth: { base: '22ch', xl: '30ch' },
          color: 'text',
          animation: 'rise 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
          animationDelay: '0ms',
        })}
      >
        Closing the gap between what gets designed and what gets built.
      </h1>
      <FoldedNav />
      <div
        className={css({
          marginTop: { base: '0', md: 'clamp(6px, 1.4vw, 12px)' },
          textAlign: 'center',
          color: 'textMuted',
          textStyle: 'sm',
          letterSpacing: 'wide',
          textTransform: 'uppercase',
        })}
      >
        Aldie, VA · 46° partly cloudy · Saturday, November 28, 2026
      </div>
    </section>
  )
}
