import { css } from '../../../styled-system/css'
import { PageMark } from './PageMark'

export function CaseMissing() {
  return (
    <section
      className={css({
        position: 'relative',
        bg: 'bg',
        minHeight: '70vh',
        paddingTop: 'clamp(96px, 12vw, 140px)',
        paddingBottom: 'clamp(40px, 6vw, 72px)',
        paddingInline: 'clamp(24px, 6vw, 112px)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        alignItems: 'flex-end',
        textAlign: 'right',
        gap: '5',
      })}
    >
      <PageMark />
      <h1
        className={css({
          fontFamily: 'body',
          textStyle: '3xl',
          fontWeight: 'normal',
          textTransform: 'lowercase',
          color: 'text',
          maxWidth: '16ch',
          animation: 'wipe 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
          animationDelay: '0ms',
        })}
      >
        No project at this address.
      </h1>
      <a
        href="/#work"
        className={css({
          display: 'inline-block',
          textStyle: 'base',
          color: 'accent',
          borderBottomWidth: '2px',
          borderBottomStyle: 'solid',
          borderBottomColor: 'accent',
          minHeight: '44px',
          lineHeight: '40px',
        })}
      >
        Back to the index →
      </a>
    </section>
  )
}
