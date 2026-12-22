import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'

export function AboutLead() {
  return (
    <section>
      <div
        className={css({
          fontSize: '13px',
          fontWeight: 'bold',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          color: 'textMuted',
          marginBottom: '10px',
        })}
      >
        Roster card
      </div>
      <p
        className={css({
          textStyle: 'lede',
          fontSize: { base: '19px', md: '22px' },
          lineHeight: '1.5',
          maxWidth: '46ch',
          color: 'text',
        })}
      >
        {identity.statement}
      </p>
    </section>
  )
}
