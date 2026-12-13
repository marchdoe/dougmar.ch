import { css } from '../../../styled-system/css'
import { capabilities } from '../../content/timeline'
import { SectionHead } from './SectionHead'

export function CapabilitiesCard() {
  return (
    <section
      className={css({
        marginTop: '64px',
        bg: 'surface',
        borderStyle: 'solid',
        borderWidth: '2px',
        borderColor: 'borderStrong',
        padding: { base: '4', md: '5' },
      })}
    >
      <SectionHead>Capabilities</SectionHead>
      <ul
        className={css({
          listStyle: 'none',
          display: 'grid',
          gridTemplateColumns: { base: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))' },
          columnGap: '32px',
          marginTop: '12px',
        })}
      >
        {capabilities.map((c) => (
          <li
            key={c}
            className={css({
              fontSize: 'sm',
              fontWeight: 'semibold',
              textTransform: 'uppercase',
              letterSpacing: 'wide',
              paddingBlock: '10px',
              borderBottom: '1px solid',
              borderBottomColor: 'border',
              color: 'text',
            })}
          >
            {c}
          </li>
        ))}
      </ul>
    </section>
  )
}
