import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'
import { Dim } from './Dim'

export function NameBlock() {
  return (
    <section
      className={css({
        order: { base: 1, md: 2 },
        marginTop: { base: '20px', md: '32px', xl: '8px' },
      })}
    >
      <div className={css({ display: 'flex', alignItems: 'flex-end', gap: '24px' })}>
        <div className={css({ display: 'inline-block', minWidth: '0px' })}>
          <Dim>h1, Space Mono Bold</Dim>
          <h1
            className={css({
              margin: '0px',
              fontFamily: 'display',
              fontWeight: 'bold',
              fontSize: 'clamp(81px, 11.1vw, 160px)',
              lineHeight: '0.92',
              letterSpacing: '-0.04em',
              color: 'text',
            })}
          >
            {identity.name}
          </h1>
        </div>
        <span
          aria-hidden="true"
          className={css({
            display: { base: 'none', xl: 'flex' },
            alignItems: 'center',
            justifyContent: 'center',
            flex: 'none',
            width: '148px',
            height: '148px',
            marginTop: '0px',
            marginRight: '6px',
            marginBottom: '4px',
            marginLeft: 'auto',
            border: '3px solid',
            borderColor: 'accent',
            borderRadius: '50%',
            color: 'accent',
            fontFamily: 'display',
            fontWeight: 'bold',
            fontSize: '54px',
            letterSpacing: '-0.02em',
            transform: 'rotate(-10deg)',
          })}
        >
          OK
        </span>
      </div>
      <p
        className={css({
          marginTop: { base: '18px', md: '26px' },
          marginBottom: '0px',
          fontSize: '15px',
          fontWeight: 'bold',
          letterSpacing: '0.09em',
          textTransform: 'uppercase',
          color: 'text',
        })}
      >
        {identity.role}
      </p>
    </section>
  )
}
