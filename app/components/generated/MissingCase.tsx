import { css } from '../../../styled-system/css'
import { BrandLockup } from '../BrandLockup'

export function MissingCase() {
  return (
    <section
      className={css({
        bg: 'bg',
        paddingTop: { base: '40px', lg: '96px' },
        paddingBottom: { base: '56px', lg: '96px' },
        paddingInline: { base: '28px', lg: '6vw' },
      })}
    >
      <BrandLockup variant="stacked-md" mode="original" />
      <h1
        className={css({
          marginTop: '48px',
          fontFamily: 'display',
          fontWeight: 'light',
          fontSize: 'clamp(44px, 7.5vw, 108px)',
          lineHeight: '1',
          color: { base: 'text', _light: 'field' },
        })}
      >
        Not in the index
      </h1>
      <a
        href="/"
        className={css({
          display: 'inline-flex',
          alignItems: 'center',
          minHeight: '44px',
          marginTop: '24px',
          fontSize: '17px',
          fontWeight: 'bold',
          color: 'accent',
          textDecoration: 'underline',
          textUnderlineOffset: '5px',
        })}
      >
        Back to the work
      </a>
    </section>
  )
}
