import { css } from '../../../styled-system/css'
import { personal } from '../../content/about'

const ROWS = [
  { k: 'Holes in one', v: String(personal.holesInOne) },
  { k: 'Sport', v: personal.sport },
  { k: 'Teams', v: personal.teams.join(', ') },
  { k: 'Current focus', v: personal.currentFocus },
]

export function PersonalList() {
  return (
    <section
      aria-labelledby="per-h"
      className={css({
        bg: 'bg',
        color: 'text',
        paddingInline: { base: '20px', sm: '40px', lg: '64px' },
        paddingTop: { base: '56px', lg: '96px' },
        paddingBottom: { base: '56px', lg: '88px' },
      })}
    >
      <h2
        id="per-h"
        className={css({
          fontFamily: 'display',
          fontWeight: 'light',
          fontSize: { base: '40px', lg: '64px' },
          lineHeight: '1',
          letterSpacing: '-0.02em',
        })}
      >
        Personal
      </h2>
      <dl
        className={css({
          display: 'grid',
          gridTemplateColumns: { base: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' },
          rowGap: '18px',
          columnGap: '24px',
          marginTop: '32px',
        })}
      >
        {ROWS.map((r) => (
          <div key={r.k}>
            <dt
              className={css({
                fontSize: '12px',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'textFaint',
                fontWeight: '600',
              })}
            >
              {r.k}
            </dt>
            <dd
              className={css({
                fontSize: '16px',
                lineHeight: '1.4',
                color: 'text',
                maxWidth: '40ch',
              })}
            >
              {r.v}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
