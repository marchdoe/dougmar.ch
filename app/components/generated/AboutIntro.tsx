import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'

export function AboutIntro() {
  return (
    <section
      className={css({
        paddingTop: { base: '40px', lg: '72px' },
        paddingBottom: { base: '40px', lg: '56px' },
        paddingInline: { base: '5vw', lg: '6vw' },
        borderBottomWidth: '1px',
        borderBottomStyle: 'solid',
        borderBottomColor: 'borderStrong',
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
      })}
    >
      <div
        className={css({
          fontSize: 'sm',
          fontVariant: 'small-caps',
          textTransform: 'lowercase',
          letterSpacing: 'wider',
          color: 'textMuted',
        })}
      >
        About
      </div>
      <h1
        className={css({
          fontFamily: 'display',
          fontWeight: 'normal',
          fontVariant: 'small-caps',
          fontSize: { base: 'lg', lg: '32px' },
          lineHeight: 'snug',
          color: 'text',
          maxWidth: '46ch',
          animation: 'settle 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
          animationDelay: '0ms',
        })}
      >
        {identity.statement}
      </h1>
      <p className={css({ fontSize: 'base', color: 'textMuted', maxWidth: '50ch' })}>
        <b className={css({ color: 'text', fontWeight: 'bold' })}>{identity.name}</b>,{' '}
        {identity.role}
      </p>
    </section>
  )
}
