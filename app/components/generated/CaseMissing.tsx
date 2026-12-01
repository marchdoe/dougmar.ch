import { css } from '../../../styled-system/css'

export function CaseMissing() {
  return (
    <section
      className={css({
        bg: 'field',
        color: 'fieldInk',
        paddingTop: { base: '40px', lg: '72px' },
        paddingBottom: { base: '56px', lg: '72px' },
        paddingInline: { base: '5vw', lg: '6vw' },
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
      })}
    >
      <h1
        className={css({
          fontFamily: 'display',
          fontWeight: 'bold',
          fontVariant: 'small-caps',
          fontSize: '4xl',
          lineHeight: '0.95',
          color: 'fieldInk',
        })}
      >
        No case study here
      </h1>
      <a
        href="/#work"
        className={css({
          alignSelf: 'flex-start',
          display: 'inline-flex',
          alignItems: 'center',
          minHeight: '44px',
          fontSize: 'sm',
          fontWeight: 'bold',
          color: 'fieldInk',
          textDecoration: 'underline',
          textUnderlineOffset: '4px',
          _hover: { color: 'fieldInk' },
        })}
      >
        Back to the work index →
      </a>
    </section>
  )
}
