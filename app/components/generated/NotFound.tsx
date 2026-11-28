import { css } from '../../../styled-system/css'
import { FoldedNav } from './FoldedNav'

export function NotFound() {
  return (
    <section
      className={css({
        bg: 'surface',
        color: 'text',
        paddingInline: '6vw',
        paddingTop: 'clamp(20px, 3vw, 34px)',
        paddingBottom: 'clamp(40px, 6vw, 96px)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        rowGap: '5',
      })}
    >
      <h1
        className={css({
          fontFamily: 'display',
          fontStyle: 'italic',
          fontWeight: 'light',
          textTransform: 'uppercase',
          textStyle: '2xl',
          color: 'text',
          animation: 'rise 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
          animationDelay: '0ms',
        })}
      >
        Not in the index
      </h1>
      <FoldedNav />
      <a
        href="/#work"
        className={css({
          display: 'inline-flex',
          alignItems: 'center',
          minHeight: '44px',
          textStyle: 'sm',
          letterSpacing: 'wide',
          textTransform: 'uppercase',
          fontWeight: 'bold',
          color: { base: 'accentAlt', _light: 'accent' },
          borderBottomWidth: '2px',
          borderBottomStyle: 'solid',
          borderColor: { base: 'accentAlt', _light: 'accent' },
        })}
      >
        Back to the work →
      </a>
    </section>
  )
}
