import { css } from '../../../styled-system/css'
import { capabilities } from '../../content/timeline'

export function CapabilitiesPanel() {
  return (
    <section
      className={css({
        marginTop: '44px',
        bg: 'field',
        color: 'fieldInk',
        paddingTop: '28px',
        paddingInline: '24px',
        paddingBottom: '30px',
        lg: { paddingTop: '34px', paddingInline: '40px', paddingBottom: '38px' },
      })}
    >
      <div
        className={css({
          fontSize: '12px',
          fontWeight: 'bold',
          textTransform: 'uppercase',
          letterSpacing: '0.14em',
          color: 'fieldInkMuted',
          marginBottom: '14px',
        })}
      >
        Capabilities
      </div>
      <ul className={css({ display: 'flex', flexWrap: 'wrap', rowGap: '8px', columnGap: '10px' })}>
        {capabilities.map((cap) => (
          <li
            key={cap}
            className={css({
              fontSize: '14px',
              fontVariant: 'small-caps',
              textTransform: 'lowercase',
              letterSpacing: 'wide',
              color: 'fieldInk',
              borderWidth: '1px',
              borderStyle: 'solid',
              borderColor: 'fieldBorder',
              borderRadius: 'sm',
              paddingBlock: '5px',
              paddingInline: '10px',
            })}
          >
            {cap}
          </li>
        ))}
      </ul>
    </section>
  )
}
