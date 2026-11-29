import { css } from '../../../styled-system/css'
import { BrandLockup } from '../BrandLockup'

export function SimpleBand() {
  return (
    <div
      className={css({
        bg: 'bg',
        color: 'text',
        paddingTop: { base: '40px', lg: '96px' },
        paddingBottom: { base: '56px', lg: '96px' },
        paddingInline: { base: '28px', lg: '5vw' },
        minHeight: { base: '94vh', lg: '100vh' },
        display: 'flex',
        flexDirection: 'column',
        minWidth: '0',
      })}
    >
      <BrandLockup variant="stacked-md" mode="original" />
      <div
        className={css({
          marginTop: 'auto',
          marginBottom: 'auto',
          paddingTop: { base: '48px', lg: '0' },
          maxWidth: '100%',
          minWidth: '0',
        })}
      >
        <h1
          className={css({
            fontFamily: 'display',
            fontWeight: 'light',
            fontSize: 'clamp(44px, 7.5vw, 108px)',
            lineHeight: '1',
            letterSpacing: '-0.012em',
            textAlign: 'left',
            textTransform: 'none',
            color: { base: 'text', _light: 'field' },
            _after: { content: '","' },
          })}
        >
          Life is really simple
        </h1>
        {/* Mockup amber-dark has no semantic token; nearest is accent. */}
        <p
          className={css({
            marginTop: '34px',
            fontFamily: 'display',
            fontWeight: 'bold',
            fontSize: 'clamp(15px, 2.4vw, 22px)',
            letterSpacing: 'widest',
            textTransform: 'uppercase',
            color: 'accent',
          })}
        >
          <span
            aria-hidden="true"
            className={css({
              display: 'inline-block',
              width: '1em',
              borderTopWidth: '1px',
              borderTopStyle: 'solid',
              borderTopColor: 'textFaint',
              verticalAlign: 'middle',
              marginRight: '0.5em',
            })}
          />
          Confucius
        </p>
      </div>
    </div>
  )
}
