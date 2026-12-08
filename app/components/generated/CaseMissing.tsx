import { css } from '../../../styled-system/css'

export function CaseMissing() {
  return (
    <section
      className={css({
        bg: 'bg',
        paddingInline: { base: '4', md: '6', xl: '8' },
        paddingBlock: '7',
        textAlign: 'center',
      })}
    >
      <h1
        className={css({
          fontFamily: 'display',
          fontWeight: 'bold',
          textStyle: '3xl',
          color: 'text',
        })}
      >
        Project not found
      </h1>
      <p className={css({ textStyle: 'base', marginTop: '4' })}>
        <a href="/#work">Back to selected work</a>
      </p>
    </section>
  )
}
