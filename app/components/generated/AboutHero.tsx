import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'
import { PageMark } from './PageMark'

const nameLine = [identity.name, identity.role].filter(Boolean).join(', ')

export function AboutHero() {
  return (
    <header
      className={css({
        bg: 'bg',
        paddingTop: { base: '28px', lg: '40px' },
        paddingInline: { base: '5vw', lg: '6vw' },
        paddingBottom: { base: '44px', lg: '72px' },
      })}
    >
      <PageMark />
      <h1
        className={css({
          fontFamily: 'body',
          textStyle: 'lg',
          lineHeight: '1.5',
          fontWeight: 'normal',
          color: 'text',
          maxWidth: '62ch',
          marginTop: { base: '24px', lg: '48px' },
          animation: 'wipe 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
          animationDelay: '0ms',
        })}
      >
        {identity.statement}
      </h1>
      <p
        className={css({
          marginTop: '20px',
          marginBottom: '0',
          fontFamily: 'display',
          textTransform: 'uppercase',
          fontSize: 'clamp(20px, 3vw, 30px)',
          letterSpacing: '0.01em',
          color: 'textMuted',
          animation: 'wipe 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
          animationDelay: '80ms',
        })}
      >
        {nameLine}
      </p>
    </header>
  )
}
