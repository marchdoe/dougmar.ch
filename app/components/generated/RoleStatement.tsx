import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'

export function RoleStatement() {
  return (
    <section
      className={css({
        display: 'grid',
        gridTemplateColumns: {
          base: 'minmax(0, 1fr)',
          xl: 'minmax(0, 5fr) minmax(0, 7fr)',
        },
        gap: { base: '16px', xl: '40px' },
        paddingInline: { base: '20px', sm: '56px', xl: 'clamp(72px, 6.25vw, 90px)' },
        paddingTop: { base: '40px', xl: '56px' },
        paddingBottom: { base: '48px', xl: '84px' },
      })}
    >
      <h2
        className={css({
          marginTop: '0px',
          marginBottom: '0px',
          fontFamily: 'display',
          fontWeight: 'normal',
          fontSize: 'clamp(32px, calc(24px + 2.2vw), 56px)',
          lineHeight: '1.12',
        })}
      >
        {identity.role}
      </h2>
      <p
        className={css({
          marginTop: '0px',
          marginBottom: '0px',
          fontSize: { base: '18px', xl: '22px' },
          lineHeight: { base: '1.55', xl: '1.5' },
          maxWidth: { base: '56ch', xl: '62ch' },
        })}
      >
        {identity.statement}
      </p>
    </section>
  )
}
