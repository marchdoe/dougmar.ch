import { css } from '../../../styled-system/css'
import { capabilities } from '../../content/timeline'

export function PositionsPlayed() {
  return (
    <section>
      <h2
        className={css({
          fontFamily: 'display',
          fontWeight: 'bold',
          textStyle: 'xl',
          marginTop: '48px',
          marginBottom: '16px',
          paddingBottom: '10px',
          borderBottomStyle: 'solid',
          borderBottomWidth: '3px',
          borderBottomColor: 'borderStrong',
        })}
      >
        Positions played
      </h2>
      <ul
        className={css({
          display: 'grid',
          gridTemplateColumns: { base: '1fr', md: '1fr 1fr' },
          columnGap: '32px',
          paddingLeft: '0',
        })}
      >
        {capabilities.map((c) => (
          <li
            key={c}
            className={css({
              listStyle: 'none',
              fontSize: '16px',
              paddingBlock: '10px',
              borderBottomStyle: 'solid',
              borderBottomWidth: '1px',
              borderBottomColor: 'border',
            })}
          >
            {c}
          </li>
        ))}
      </ul>
    </section>
  )
}
