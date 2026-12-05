import { css } from '../../../styled-system/css'
import { capabilities } from '../../content/timeline'
import { Reveal } from './Reveal'
import { SectionLabel } from './SectionLabel'

export function CapabilityList() {
  return (
    <Reveal label="Capabilities">
      <div
        className={css({
          paddingTop: { base: '48px', md: '64px' },
          paddingInline: { base: '24px', md: '5vw' },
        })}
      >
        <SectionLabel>Capabilities</SectionLabel>
        <div className={css({ display: 'flex', flexWrap: 'wrap', rowGap: '2', columnGap: '2' })}>
          {capabilities.map((cap) => (
            <span
              key={cap}
              className={css({
                fontSize: 'sm',
                fontWeight: 'bold',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                color: 'text',
                paddingBlock: '1',
                paddingInline: '3',
                borderWidth: '1px',
                borderStyle: 'solid',
                borderColor: 'border',
              })}
            >
              {cap}
            </span>
          ))}
        </div>
      </div>
    </Reveal>
  )
}
