import { css } from '../../../styled-system/css'
import { NavRow } from './NavRow'

export function WorkNotFound() {
  return (
    <section
      className={css({
        paddingTop: '40px',
        paddingBottom: '96px',
        paddingInline: 'clamp(24px, 6vw, 112px)',
        bg: 'bg',
      })}
    >
      <h1
        className={css({
          fontFamily: 'display',
          fontStyle: 'italic',
          fontWeight: 'light',
          textStyle: '3xl',
          color: 'text',
        })}
      >
        No project by that name.
      </h1>
      <p
        className={css({
          textStyle: 'base',
          color: 'textMuted',
          marginTop: '16px',
          maxWidth: '48ch',
        })}
      >
        The full list lives on the <a href="/work">work index</a>.
      </p>
      <NavRow />
    </section>
  )
}
