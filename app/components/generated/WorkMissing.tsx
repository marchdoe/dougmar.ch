import { css } from '../../../styled-system/css'

export function WorkMissing() {
  return (
    <section
      className={css({
        bg: 'field',
        color: 'fieldInk',
        marginTop: '40px',
        paddingBlock: '48px',
        paddingInline: { base: '7vw', lg: '6vw' },
        display: 'flex',
        flexDirection: 'column',
        gap: '18px',
      })}
    >
      <h1
        className={css({
          fontFamily: 'display',
          fontWeight: 'bold',
          textStyle: '2xl',
          textTransform: 'uppercase',
          color: 'fieldInk',
        })}
      >
        No project here
      </h1>
      <a
        href="/"
        className={css({
          color: 'fieldInk',
          textDecoration: 'underline',
          fontFamily: 'display',
          fontSize: 'sm',
          minHeight: '44px',
          display: 'inline-flex',
          alignItems: 'center',
        })}
      >
        Back to the index
      </a>
    </section>
  )
}
