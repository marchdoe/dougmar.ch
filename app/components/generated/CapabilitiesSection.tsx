import { css } from '../../../styled-system/css'
import { capabilities } from '../../content/timeline'
import { SectionHead } from './SectionHead'

export function CapabilitiesSection() {
  return (
    <section
      aria-labelledby="cap-head"
      className={css({
        bg: 'bg',
        color: 'text',
        paddingInline: { base: '16px', md: '32px', xl: '56px' },
        paddingBottom: { base: '40px', md: '64px' },
      })}
    >
      <SectionHead id="cap-head" title="Capabilities" note={`${capabilities.length} disciplines`} />
      <ul className={css({ listStyle: 'none', display: 'flex', flexWrap: 'wrap', gap: '8px' })}>
        {capabilities.map((c) => (
          <li
            key={c}
            className={css({
              bg: 'surface',
              color: 'text',
              borderWidth: '1px',
              borderStyle: 'solid',
              borderColor: 'textMuted',
              paddingBlock: '8px',
              paddingInline: '12px',
              fontSize: 'sm',
              fontWeight: 'bold',
              letterSpacing: 'wide',
              textTransform: 'uppercase',
              lineHeight: '1.3',
            })}
          >
            {c}
          </li>
        ))}
      </ul>
    </section>
  )
}
