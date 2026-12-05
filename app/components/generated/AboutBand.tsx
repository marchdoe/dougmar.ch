import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'

export function AboutBand() {
  return (
    <section
      className={css({
        bg: 'field',
        color: 'fieldInk',
        paddingTop: { base: '34px', md: '40px' },
        paddingBottom: { base: '40px', md: '56px' },
        paddingInline: { base: '24px', md: '5vw' },
      })}
    >
      <div
        className={css({
          display: 'flex',
          flexWrap: 'wrap',
          columnGap: '16px',
          rowGap: '4px',
          fontFamily: 'body',
          fontWeight: 'bold',
          fontSize: '12px',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          color: 'fieldInkMuted',
          marginBottom: '16px',
        })}
      >
        <span>{identity.name}</span>
        <span>{identity.role}</span>
      </div>
      <h1
        className={css({
          fontFamily: 'display',
          fontWeight: 'bold',
          fontSize: 'clamp(20px, 2.4vw, 34px)',
          lineHeight: '1.3',
          letterSpacing: '0',
          maxWidth: '38ch',
          color: 'fieldInk',
          textAlign: 'left',
        })}
      >
        {identity.statement}
      </h1>
    </section>
  )
}
