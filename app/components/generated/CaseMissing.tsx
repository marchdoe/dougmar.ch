import { css } from '../../../styled-system/css'

export function CaseMissing() {
  return (
    <section
      className={css({
        bg: 'bg',
        paddingBlock: 'clamp(40px, 8vh, 96px)',
        paddingInline: 'clamp(24px, 6vw, 112px)',
        textAlign: 'center',
      })}
    >
      <h1
        className={css({
          fontFamily: 'display',
          fontStyle: 'italic',
          fontWeight: 'normal',
          textStyle: '3xl',
          color: 'text',
        })}
      >
        No project by that name.
      </h1>
      <a
        href="/"
        className={css({
          display: 'inline-flex',
          alignItems: 'center',
          minHeight: '44px',
          marginTop: '4',
          textStyle: 'sm',
          color: 'accentAlt',
        })}
      >
        Back to the index →
      </a>
    </section>
  )
}
