import { css } from '../../../styled-system/css'
import { answerRows, yearRange } from './answerKey'
import { WorkRow } from './WorkRow'

export function WorkList() {
  return (
    <section aria-labelledby="wl-h" className={css({ marginTop: { base: '44px', xl: '80px' } })}>
      <div
        className={css({
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'baseline',
          borderBottom: '2px solid',
          borderBottomColor: 'borderStrong',
          paddingBottom: '8px',
        })}
      >
        <h2
          id="wl-h"
          className={css({
            fontFamily: 'display',
            fontWeight: 'bold',
            fontVariationSettings: "'wdth' 118",
            fontSize: { base: '32px', xl: '56px' },
            lineHeight: '1',
            letterSpacing: '-0.015em',
            color: 'text',
          })}
        >
          Work
        </h2>
        <span
          className={css({
            fontSize: { base: '13px', xl: '14px' },
            fontWeight: 'semibold',
            letterSpacing: '0.09em',
            textTransform: 'uppercase',
            color: 'textMuted',
          })}
        >
          {yearRange}
        </span>
      </div>
      <ul
        className={css({
          listStyle: 'none',
          display: 'grid',
          gridTemplateColumns: {
            base: 'minmax(0, 1fr)',
            md: 'repeat(2, minmax(0, 1fr))',
            xl: 'repeat(4, minmax(0, 1fr))',
          },
          columnGap: { base: '0', md: '32px', xl: '28px' },
        })}
      >
        {answerRows.map((row) => (
          <WorkRow key={row.project.slug} row={row} />
        ))}
      </ul>
    </section>
  )
}
