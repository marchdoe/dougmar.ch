import { css } from '../../../styled-system/css'

export function CaseMissing() {
  return (
    <section
      className={css({
        bg: 'bg',
        color: 'text',
        paddingInline: { base: '20px', sm: '40px', lg: '64px' },
        paddingBottom: { base: '64px', lg: '104px' },
      })}
    >
      <h1
        className={css({
          fontFamily: 'display',
          textStyle: '4xl',
          fontWeight: 'light',
          marginTop: '36px',
        })}
      >
        Not found
      </h1>
      <p
        className={css({
          marginTop: '20px',
          fontSize: '18px',
          lineHeight: '1.55',
          maxWidth: '40ch',
          color: 'textMuted',
        })}
      >
        No project lives at this address.
      </p>
      <a
        href="/work"
        className={css({
          display: 'inline-flex',
          alignItems: 'center',
          minHeight: '44px',
          marginTop: '16px',
          color: 'accent',
          fontWeight: '600',
          textDecoration: 'none',
        })}
      >
        Back to the work
      </a>
    </section>
  )
}
