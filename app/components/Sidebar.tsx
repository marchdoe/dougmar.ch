import { css } from '../../styled-system/css'
import { identity } from '../content/about'

const navLink = css({
  display: 'inline-block',
  minHeight: '44px',
  lineHeight: '44px',
  color: 'accent',
  textDecorationLine: 'underline',
  textDecorationThickness: '1px',
  textUnderlineOffset: '6px',
  _hover: { color: 'accentAlt' },
})

export function Sidebar() {
  return (
    <footer
      className={css({
        bg: 'bgAlt',
        borderTopWidth: '2px',
        borderTopStyle: 'solid',
        borderTopColor: 'borderStrong',
        paddingTop: 'clamp(48px, 7vw, 80px)',
        paddingBottom: 'clamp(56px, 8vw, 96px)',
        paddingInline: 'clamp(24px, 6vw, 112px)',
        minHeight: '160px',
        display: 'grid',
        gridTemplateColumns: { base: '1fr', lg: '1.3fr 0.9fr' },
        alignItems: { lg: 'end' },
        gap: 'clamp(28px, 4vw, 48px)',
      })}
    >
      <nav aria-label="Site">
        <p
          className={css({
            textStyle: 'lg',
            lineHeight: '1.4',
            color: 'textMuted',
            maxWidth: '30ch',
          })}
        >
          See{' '}
          <a href="/work" className={navLink}>
            the work
          </a>
          , read{' '}
          <a href="/about" className={navLink}>
            about me
          </a>
          , or{' '}
          <a href={`mailto:${identity.email}`} className={navLink}>
            get in touch
          </a>
          .
        </p>
      </nav>
      <div className={css({ display: 'flex', flexDirection: 'column', gap: '3' })}>
        <p className={css({ textStyle: 'base', color: 'text' })}>
          <strong className={css({ fontWeight: 'bold' })}>{identity.name}</strong>, {identity.role}.
        </p>
        <p className={css({ textStyle: 'sm', letterSpacing: '0.03em', color: 'textFaint' })}>
          On rotation: <span className={css({ color: 'textMuted' })}>Tobin Sprout</span> and{' '}
          <span className={css({ color: 'textMuted' })}>Radiohead</span>.
        </p>
      </div>
    </footer>
  )
}
