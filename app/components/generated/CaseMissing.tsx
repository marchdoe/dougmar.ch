import { css } from '../../../styled-system/css'

export function CaseMissing() {
  return (
    <section
      className={css({
        bg: 'field',
        color: 'fieldInk',
        paddingTop: { base: '34px', md: '48px' },
        paddingBottom: { base: '40px', md: '64px' },
        paddingInline: { base: '24px', md: '5vw' },
      })}
    >
      <h1
        className={css({
          fontFamily: 'display',
          fontWeight: 'bold',
          fontSize: 'clamp(28px, 6vw, 96px)',
          textTransform: 'uppercase',
          lineHeight: '1',
          color: 'fieldInk',
        })}
      >
        Not on the board
      </h1>
      <a
        href="/#work"
        className={css({
          display: 'inline-flex',
          alignItems: 'center',
          minHeight: '44px',
          marginTop: '24px',
          fontWeight: 'bold',
          fontSize: '13px',
          letterSpacing: '0.09em',
          textTransform: 'uppercase',
          color: 'fieldInk',
          borderBottomWidth: '2px',
          borderBottomStyle: 'solid',
          borderBottomColor: 'accentAlt',
          _hover: { color: 'fieldInkMuted' },
        })}
      >
        Back to the work
      </a>
    </section>
  )
}
